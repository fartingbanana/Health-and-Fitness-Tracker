"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";

export async function saveJournalEntry(promptId: string, response: string) {
  await prisma.journalEntry.upsert({
    where: { promptId },
    update: { response },
    create: { promptId, response },
  });
  revalidatePath("/journal");
  return { ok: true as const };
}
