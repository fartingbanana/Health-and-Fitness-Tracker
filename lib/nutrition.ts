import { prisma } from "@/lib/db";

/** Case-insensitive substring match of typed ingredient text against the avoid-list
 * (name + aliases). Returns the matched AvoidIngredient's id, or null if nothing matches. */
export async function flagIngredientText(text: string): Promise<string | null> {
  const trimmed = text.trim().toLowerCase();
  if (!trimmed) return null;

  const avoidList = await prisma.avoidIngredient.findMany();
  for (const item of avoidList) {
    const names = [item.name, ...item.aliases].map((n) => n.toLowerCase());
    if (names.some((n) => trimmed.includes(n))) return item.id;
  }
  return null;
}
