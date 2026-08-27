export type ExerciseOption = {
  id: string;
  name: string;
  variantLabel: string | null;
  defaultSets: number | null;
  defaultReps: number | null;
  formCue: string | null;
};

export type SlotWithOptions = {
  id: string;
  name: string;
  order: number;
  exerciseOptions: ExerciseOption[];
};

export type SetRowState = {
  clientId: string;
  setNumber: number;
  reps: number;
  weightLbs: number;
};

export type ExerciseRowState = {
  clientId: string;
  exerciseId: string | null;
  sets: SetRowState[];
};

export type SlotState = Record<string, ExerciseRowState[]>; // keyed by slotId

export const MAX_SETS = 5;
export const DEFAULT_REPS = 10;
export const DEFAULT_WEIGHT = 45;

export function newClientId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
}

export function emptySetRow(setNumber: number, reps = DEFAULT_REPS, weightLbs = DEFAULT_WEIGHT): SetRowState {
  return { clientId: newClientId(), setNumber, reps, weightLbs };
}

export function emptyExerciseRow(): ExerciseRowState {
  return { clientId: newClientId(), exerciseId: null, sets: [emptySetRow(1)] };
}
