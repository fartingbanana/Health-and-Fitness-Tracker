export const JOURNAL_SECTIONS = [
  { value: "WHY_IM_DOING_THIS", slug: "why-im-doing-this", label: "Why I'm Doing This" },
  { value: "MONTH_1", slug: "month-1", label: "Month 1" },
  { value: "MONTH_2", slug: "month-2", label: "Month 2" },
  { value: "MONTH_3", slug: "month-3", label: "Month 3" },
  { value: "MONTH_4", slug: "month-4", label: "Month 4" },
  { value: "MONTH_5", slug: "month-5", label: "Month 5 — Final Push" },
  { value: "GOAL_REACHED", slug: "goal-reached", label: "Goal Reached" },
] as const;

export type JournalSectionValue = (typeof JOURNAL_SECTIONS)[number]["value"];

export function journalSectionBySlug(slug: string) {
  return JOURNAL_SECTIONS.find((s) => s.slug === slug);
}
