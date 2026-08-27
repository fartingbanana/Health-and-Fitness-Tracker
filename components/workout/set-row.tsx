import { X } from "lucide-react";
import { NativeSelect } from "@/components/ui/native-select";
import { Button } from "@/components/ui/button";
import { MAX_SETS, type SetRowState } from "./types";

const REPS_OPTIONS = Array.from({ length: 20 }, (_, i) => i + 1); // 1-20
const WEIGHT_OPTIONS = Array.from({ length: 60 }, (_, i) => 5 + i * 5); // 5-300 step 5
const SET_NUMBER_OPTIONS = Array.from({ length: MAX_SETS }, (_, i) => i + 1); // 1-5

export function SetRow({
  value,
  otherUsedSetNumbers,
  onChange,
  onRemove,
  removable,
}: {
  value: SetRowState;
  otherUsedSetNumbers: number[];
  onChange: (patch: Partial<Pick<SetRowState, "setNumber" | "reps" | "weightLbs">>) => void;
  onRemove: () => void;
  removable: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-20">
        <NativeSelect
          aria-label="Set number"
          value={value.setNumber}
          onChange={(e) => onChange({ setNumber: Number(e.target.value) })}
        >
          {SET_NUMBER_OPTIONS.map((n) => (
            <option key={n} value={n} disabled={otherUsedSetNumbers.includes(n)}>
              Set {n}
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="w-24">
        <NativeSelect
          aria-label="Reps"
          value={value.reps}
          onChange={(e) => onChange({ reps: Number(e.target.value) })}
        >
          {REPS_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} reps
            </option>
          ))}
        </NativeSelect>
      </div>
      <div className="w-28">
        <NativeSelect
          aria-label="Weight"
          value={value.weightLbs}
          onChange={(e) => onChange({ weightLbs: Number(e.target.value) })}
        >
          {WEIGHT_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} lbs
            </option>
          ))}
        </NativeSelect>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Remove set"
        disabled={!removable}
        onClick={onRemove}
      >
        <X className="size-3.5" />
      </Button>
    </div>
  );
}
