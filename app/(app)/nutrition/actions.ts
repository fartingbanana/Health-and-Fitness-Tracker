"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { flagIngredientText } from "@/lib/nutrition";
import { parseDateOnly } from "@/lib/date";
import type { MealType } from "@/lib/generated/prisma/client";

export type CreateMealInput = {
  date: string; // YYYY-MM-DD
  mealType: MealType;
  name?: string;
  calories?: number;
  proteinG?: number;
  fatG?: number;
  carbG?: number;
  ingredients: string[];
};

export async function createMeal(input: CreateMealInput) {
  const ingredientTexts = input.ingredients.map((t) => t.trim()).filter(Boolean);
  const flags = await Promise.all(ingredientTexts.map((text) => flagIngredientText(text)));

  await prisma.meal.create({
    data: {
      date: parseDateOnly(input.date),
      mealType: input.mealType,
      name: input.name,
      calories: input.calories,
      proteinG: input.proteinG,
      fatG: input.fatG,
      carbG: input.carbG,
      ingredients: {
        create: ingredientTexts.map((text, i) => ({ text, avoidIngredientId: flags[i] })),
      },
    },
  });

  revalidatePath("/nutrition");
  revalidatePath("/dashboard");
  return { ok: true as const };
}
