"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { parseDateOnly } from "@/lib/date";
import { generateMilestones } from "@/lib/milestones";
import type { AvoidCategory } from "@/lib/generated/prisma/client";

export async function updateGoalAndRegenerateMilestones(input: {
  startWeightLbs: number;
  goalWeightLbs: number;
  goalDate?: string; // YYYY-MM-DD
}) {
  const goalDate = input.goalDate ? parseDateOnly(input.goalDate) : null;

  await prisma.goal.upsert({
    where: { id: 1 },
    update: { startWeightLbs: input.startWeightLbs, goalWeightLbs: input.goalWeightLbs, goalDate },
    create: { id: 1, startWeightLbs: input.startWeightLbs, goalWeightLbs: input.goalWeightLbs, goalDate },
  });

  const generated = generateMilestones(input.startWeightLbs, input.goalWeightLbs, goalDate);
  await prisma.$transaction([
    prisma.milestone.deleteMany({}),
    ...generated.map((m) =>
      prisma.milestone.create({
        data: {
          type: m.type,
          label: m.label,
          targetWeightLbs: m.targetWeightLbs,
          targetDate: m.targetDate,
          order: m.order,
          achievedDate: m.type === "START" ? new Date() : null,
        },
      }),
    ),
  ]);

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  revalidatePath("/weight");
  return { ok: true as const };
}

export async function addNutritionTarget(input: { calories: number; proteinG: number; fatG: number; carbG: number }) {
  await prisma.nutritionTarget.create({ data: { effectiveDate: new Date(), ...input } });
  revalidatePath("/settings");
  revalidatePath("/dashboard");
  revalidatePath("/nutrition");
  return { ok: true as const };
}

export async function addAvoidIngredient(input: { name: string; category: AvoidCategory; note?: string }) {
  await prisma.avoidIngredient.create({ data: input });
  revalidatePath("/settings");
  return { ok: true as const };
}

export async function deleteAvoidIngredient(id: string) {
  await prisma.avoidIngredient.delete({ where: { id } });
  revalidatePath("/settings");
  return { ok: true as const };
}

export async function addCustomExercise(input: {
  slotId: string;
  name: string;
  defaultSets?: number;
  defaultReps?: number;
  formCue?: string;
}) {
  await prisma.exercise.create({
    data: {
      slotId: input.slotId,
      name: input.name,
      defaultSets: input.defaultSets,
      defaultReps: input.defaultReps,
      formCue: input.formCue,
      isCustom: true,
    },
  });
  revalidatePath("/settings");
  revalidatePath("/workouts");
  return { ok: true as const };
}

export async function toggleExerciseArchived(id: string, archived: boolean) {
  await prisma.exercise.update({ where: { id }, data: { archived } });
  revalidatePath("/settings");
  revalidatePath("/workouts");
  return { ok: true as const };
}
