"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { parseDateOnly } from "@/lib/date";

export async function saveWeeklyReflection(weekStartDate: string, notes: string) {
  const date = parseDateOnly(weekStartDate);
  await prisma.weeklyReflection.upsert({
    where: { weekStartDate: date },
    update: { notes },
    create: { weekStartDate: date, notes },
  });
  revalidatePath("/overview");
  return { ok: true as const };
}
