"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { parseDateOnly } from "@/lib/date";

export async function addWeightEntry(date: string, weightLbs: number, notes?: string) {
  await prisma.weightEntry.upsert({
    where: { date: parseDateOnly(date) },
    update: { weightLbs, notes },
    create: { date: parseDateOnly(date), weightLbs, notes },
  });
  revalidatePath("/weight");
  revalidatePath("/dashboard");
  return { ok: true as const };
}
