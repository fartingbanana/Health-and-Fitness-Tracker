import { Plus, Trash2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SetRow } from "./set-row";
import { MAX_SETS, emptySetRow, type ExerciseOption, type ExerciseRowState, type SetRowState } from "./types";

export function ExerciseRow({
  row,
  exerciseOptions,
  removable,
  onSetExercise,
  onAddSet,
  onRemoveSet,
  onUpdateSet,
  onRemoveExercise,
}: {
  row: ExerciseRowState;
  exerciseOptions: ExerciseOption[];
  removable: boolean;
  onSetExercise: (exerciseId: string) => void;
  onAddSet: () => void;
  onRemoveSet: (setClientId: string) => void;
  onUpdateSet: (setClientId: string, patch: Partial<Pick<SetRowState, "setNumber" | "reps" | "weightLbs">>) => void;
  onRemoveExercise: () => void;
}) {
  const selected = exerciseOptions.find((e) => e.id === row.exerciseId);

  return (
    <div className="rounded-lg border border-border p-3">
      <div className="flex items-center gap-2">
        <Select value={row.exerciseId ?? undefined} onValueChange={(v) => onSetExercise(v as string)}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose an exercise…">
              {(value: string | null) => {
                const opt = exerciseOptions.find((o) => o.id === value);
                if (!opt) return "Choose an exercise…";
                return opt.variantLabel ? `${opt.variantLabel} — ${opt.name}` : opt.name;
              }}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {exerciseOptions.map((opt) => (
              <SelectItem key={opt.id} value={opt.id}>
                {opt.variantLabel ? `${opt.variantLabel} — ${opt.name}` : opt.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Remove exercise"
          disabled={!removable}
          onClick={onRemoveExercise}
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>

      {selected?.formCue ? <p className="mt-1.5 text-xs italic text-muted-foreground">{selected.formCue}</p> : null}

      <div className="mt-3 flex flex-col gap-2">
        {row.sets.map((set) => (
          <SetRow
            key={set.clientId}
            value={set}
            otherUsedSetNumbers={row.sets.filter((s) => s.clientId !== set.clientId).map((s) => s.setNumber)}
            onChange={(patch) => onUpdateSet(set.clientId, patch)}
            onRemove={() => onRemoveSet(set.clientId)}
            removable={row.sets.length > 1}
          />
        ))}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        className="mt-2"
        disabled={row.sets.length >= MAX_SETS}
        onClick={onAddSet}
      >
        <Plus className="size-3.5" />
        Add set
      </Button>
    </div>
  );
}

// Re-exported so callers constructing a fresh set row (e.g. "+ Add Set") pick the next unused
// set number rather than always defaulting back to 1.
export function nextSetNumber(existing: SetRowState[]): number {
  for (let n = 1; n <= MAX_SETS; n++) {
    if (!existing.some((s) => s.setNumber === n)) return n;
  }
  return existing.length + 1;
}

export { emptySetRow };
