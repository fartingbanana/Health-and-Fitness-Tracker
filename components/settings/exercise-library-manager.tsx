"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { addCustomExercise, toggleExerciseArchived } from "@/app/(app)/settings/actions";
import { weekdayLabel, type WeekdayName } from "@/lib/date";

type SlotOption = {
  id: string;
  name: string;
  weekday: WeekdayName;
  exercises: { id: string; name: string; variantLabel: string | null; archived: boolean }[];
};

export function ExerciseLibraryManager({ slots }: { slots: SlotOption[] }) {
  const [slotId, setSlotId] = useState(slots[0]?.id ?? "");
  const [name, setName] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [formCue, setFormCue] = useState("");
  const [pending, startTransition] = useTransition();

  const selectedSlot = slots.find((s) => s.id === slotId);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !slotId) return;
    startTransition(async () => {
      try {
        await addCustomExercise({
          slotId,
          name: name.trim(),
          defaultSets: sets ? Number(sets) : undefined,
          defaultReps: reps ? Number(reps) : undefined,
          formCue: formCue || undefined,
        });
        setName("");
        setSets("");
        setReps("");
        setFormCue("");
        toast.success("Exercise added");
      } catch (err) {
        console.error(err);
        toast.error("Couldn't add — try again.");
      }
    });
  }

  function handleToggleArchived(id: string, archived: boolean) {
    startTransition(async () => {
      await toggleExerciseArchived(id, archived);
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label>Slot</Label>
        <Select value={slotId} onValueChange={(v) => setSlotId((v as string) ?? "")}>
          <SelectTrigger className="w-full sm:w-72">
            <SelectValue>
              {(value: string | null) => {
                const slot = slots.find((s) => s.id === value);
                return slot ? `${weekdayLabel(slot.weekday)} — ${slot.name}` : "Choose a slot…";
              }}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {slots.map((s) => (
              <SelectItem key={s.id} value={s.id}>
                {weekdayLabel(s.weekday)} — {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedSlot ? (
        <div className="flex flex-col gap-1.5 rounded-lg border border-border p-3">
          {selectedSlot.exercises.length === 0 ? (
            <p className="text-sm text-muted-foreground">No exercises yet.</p>
          ) : (
            selectedSlot.exercises.map((ex) => (
              <div key={ex.id} className="flex items-center justify-between text-sm">
                <span className={ex.archived ? "text-muted-foreground line-through" : "text-foreground"}>
                  {ex.variantLabel ? `${ex.variantLabel} — ${ex.name}` : ex.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Active</span>
                  <Switch checked={!ex.archived} onCheckedChange={(checked) => handleToggleArchived(ex.id, !checked)} />
                </div>
              </div>
            ))
          )}
        </div>
      ) : null}

      <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="exercise-name">New exercise name</Label>
          <Input id="exercise-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Incline DB Press" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="exercise-sets">Default sets</Label>
          <Input id="exercise-sets" type="number" min={1} value={sets} onChange={(e) => setSets(e.target.value)} className="w-24" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="exercise-reps">Default reps</Label>
          <Input id="exercise-reps" type="number" min={1} value={reps} onChange={(e) => setReps(e.target.value)} className="w-24" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="exercise-cue">Form cue</Label>
          <Input id="exercise-cue" value={formCue} onChange={(e) => setFormCue(e.target.value)} className="w-56" />
        </div>
        <Button type="submit" disabled={pending}>
          Add exercise
        </Button>
      </form>
    </div>
  );
}
