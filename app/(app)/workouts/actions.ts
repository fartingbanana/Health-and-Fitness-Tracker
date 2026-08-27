"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { parseDateOnly } from "@/lib/date";
import type { WeekdayName } from "@/lib/date";

export type SaveSetInput = { setNumber: number; reps: number; weightLbs: number };
export type SaveExerciseInput = { exerciseId: string; sets: SaveSetInput[] };
export type SaveSlotInput = { slotId: string; exercises: SaveExerciseInput[] };
export type SaveWorkoutDayInput = {
  date: string; // YYYY-MM-DD
  weekday: WeekdayName;
  feeling?: string;
  walkDone?: boolean;
  walkMinutes?: number;
  notes?: string;
  slots: SaveSlotInput[];
};

export async function saveWorkoutDay(input: SaveWorkoutDayInput) {
  const date = parseDateOnly(input.date);

  await prisma.$transaction(async (tx) => {
    const day = await tx.workoutDay.upsert({
      where: { date },
      update: {
        weekday: input.weekday,
        feeling: input.feeling,
        walkDone: input.walkDone,
        walkMinutes: input.walkMinutes,
        notes: input.notes,
      },
      create: {
        date,
        weekday: input.weekday,
        feeling: input.feeling,
        walkDone: input.walkDone,
        walkMinutes: input.walkMinutes,
        notes: input.notes,
      },
    });

    // Simplest correct approach at this data volume: wipe and recreate the day's logged
    // exercises/sets from the submitted state rather than diffing row by row.
    await tx.workoutExerciseEntry.deleteMany({ where: { workoutDayId: day.id } });

    let order = 0;
    for (const slot of input.slots) {
      for (const exercise of slot.exercises) {
        if (!exercise.exerciseId) continue;
        await tx.workoutExerciseEntry.create({
          data: {
            workoutDayId: day.id,
            slotId: slot.slotId,
            exerciseId: exercise.exerciseId,
            order: order++,
            sets: {
              create: exercise.sets.map((s) => ({
                setNumber: s.setNumber,
                reps: s.reps,
                weightLbs: s.weightLbs,
              })),
            },
          },
        });
      }
    }
  });

  revalidatePath("/workouts");
  revalidatePath("/overview");
  revalidatePath("/dashboard");
  return { ok: true as const };
}
