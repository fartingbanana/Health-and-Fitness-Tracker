"use client";

import { useReducer, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { ExerciseRow, nextSetNumber } from "./exercise-row";
import { emptyExerciseRow, emptySetRow, type ExerciseRowState, type SetRowState, type SlotState, type SlotWithOptions } from "./types";
import type { WeekdayName } from "@/lib/date";
import { saveWorkoutDay, type SaveSlotInput } from "@/app/(app)/workouts/actions";

type Meta = { feeling: string; walkDone: boolean; walkMinutes: string; notes: string };

type Action =
  | { type: "ADD_EXERCISE"; slotId: string }
  | { type: "REMOVE_EXERCISE"; slotId: string; clientId: string }
  | { type: "SET_EXERCISE"; slotId: string; clientId: string; exerciseId: string }
  | { type: "ADD_SET"; slotId: string; clientId: string }
  | { type: "REMOVE_SET"; slotId: string; clientId: string; setClientId: string }
  | {
      type: "UPDATE_SET";
      slotId: string;
      clientId: string;
      setClientId: string;
      patch: Partial<Pick<SetRowState, "setNumber" | "reps" | "weightLbs">>;
    };

function reducer(state: SlotState, action: Action): SlotState {
  const rows = state[action.slotId] ?? [];

  const updateRow = (clientId: string, fn: (row: ExerciseRowState) => ExerciseRowState) =>
    rows.map((r) => (r.clientId === clientId ? fn(r) : r));

  switch (action.type) {
    case "ADD_EXERCISE":
      return { ...state, [action.slotId]: [...rows, emptyExerciseRow()] };

    case "REMOVE_EXERCISE":
      return { ...state, [action.slotId]: rows.filter((r) => r.clientId !== action.clientId) };

    case "SET_EXERCISE":
      return { ...state, [action.slotId]: updateRow(action.clientId, (r) => ({ ...r, exerciseId: action.exerciseId })) };

    case "ADD_SET":
      return {
        ...state,
        [action.slotId]: updateRow(action.clientId, (r) => ({
          ...r,
          sets: [...r.sets, emptySetRow(nextSetNumber(r.sets))],
        })),
      };

    case "REMOVE_SET":
      return {
        ...state,
        [action.slotId]: updateRow(action.clientId, (r) => ({
          ...r,
          sets: r.sets.filter((s) => s.clientId !== action.setClientId),
        })),
      };

    case "UPDATE_SET":
      return {
        ...state,
        [action.slotId]: updateRow(action.clientId, (r) => ({
          ...r,
          sets: r.sets.map((s) => (s.clientId === action.setClientId ? { ...s, ...action.patch } : s)),
        })),
      };

    default:
      return state;
  }
}

export function WorkoutDayForm({
  date,
  weekday,
  slots,
  initialSlotState,
  initialMeta,
}: {
  date: string;
  weekday: WeekdayName;
  slots: SlotWithOptions[];
  initialSlotState: SlotState;
  initialMeta: Meta;
}) {
  const [slotState, dispatch] = useReducer(reducer, initialSlotState);
  const [meta, setMeta] = useState<Meta>(initialMeta);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleSave() {
    const payload: SaveSlotInput[] = slots.map((slot) => ({
      slotId: slot.id,
      exercises: (slotState[slot.id] ?? [])
        .filter((row) => row.exerciseId)
        .map((row) => ({
          exerciseId: row.exerciseId as string,
          sets: row.sets.map((s) => ({ setNumber: s.setNumber, reps: s.reps, weightLbs: s.weightLbs })),
        })),
    }));

    startTransition(async () => {
      try {
        await saveWorkoutDay({
          date,
          weekday,
          feeling: meta.feeling || undefined,
          walkDone: meta.walkDone,
          walkMinutes: meta.walkMinutes ? Number(meta.walkMinutes) : undefined,
          notes: meta.notes || undefined,
          slots: payload,
        });
        toast.success("Workout saved");
        router.refresh();
      } catch (err) {
        console.error(err);
        toast.error("Couldn't save — try again.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-4 pb-24">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">How's it going today?</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="feeling">Feeling</Label>
            <Input
              id="feeling"
              placeholder="e.g. strong, tired, sore…"
              value={meta.feeling}
              onChange={(e) => setMeta((m) => ({ ...m, feeling: e.target.value }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="walk-done">Walk done</Label>
            <Switch
              id="walk-done"
              checked={meta.walkDone}
              onCheckedChange={(checked) => setMeta((m) => ({ ...m, walkDone: checked }))}
            />
          </div>
          {meta.walkDone ? (
            <div className="flex flex-col gap-2">
              <Label htmlFor="walk-minutes">Walk minutes</Label>
              <Input
                id="walk-minutes"
                type="number"
                min={0}
                value={meta.walkMinutes}
                onChange={(e) => setMeta((m) => ({ ...m, walkMinutes: e.target.value }))}
              />
            </div>
          ) : null}
        </CardContent>
      </Card>

      {slots.map((slot) => (
        <Card key={slot.id}>
          <CardHeader>
            <CardTitle className="text-base">{slot.name}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {(slotState[slot.id] ?? []).map((row) => (
              <ExerciseRow
                key={row.clientId}
                row={row}
                exerciseOptions={slot.exerciseOptions}
                removable={(slotState[slot.id] ?? []).length > 1}
                onSetExercise={(exerciseId) => dispatch({ type: "SET_EXERCISE", slotId: slot.id, clientId: row.clientId, exerciseId })}
                onAddSet={() => dispatch({ type: "ADD_SET", slotId: slot.id, clientId: row.clientId })}
                onRemoveSet={(setClientId) => dispatch({ type: "REMOVE_SET", slotId: slot.id, clientId: row.clientId, setClientId })}
                onUpdateSet={(setClientId, patch) => dispatch({ type: "UPDATE_SET", slotId: slot.id, clientId: row.clientId, setClientId, patch })}
                onRemoveExercise={() => dispatch({ type: "REMOVE_EXERCISE", slotId: slot.id, clientId: row.clientId })}
              />
            ))}
            <Button type="button" variant="secondary" size="sm" onClick={() => dispatch({ type: "ADD_EXERCISE", slotId: slot.id })}>
              <Plus className="size-3.5" />
              Add exercise
            </Button>
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Session notes</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Anything worth remembering about today's session…"
            value={meta.notes}
            onChange={(e) => setMeta((m) => ({ ...m, notes: e.target.value }))}
          />
        </CardContent>
      </Card>

      <div className="fixed inset-x-0 bottom-16 z-10 flex justify-center px-4 md:bottom-6 md:left-56 md:right-0">
        <Button size="lg" className="w-full max-w-3xl shadow-lg" disabled={pending} onClick={handleSave}>
          {pending ? "Saving…" : "Save workout"}
        </Button>
      </div>
    </div>
  );
}
