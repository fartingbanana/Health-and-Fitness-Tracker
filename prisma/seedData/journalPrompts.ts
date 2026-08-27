// Transcribed from the retired skills/_archive/weight-loss-tracker-skill.skill's
// references/journal-prompts.md.

export type SeedJournalSection =
  | "WHY_IM_DOING_THIS"
  | "MONTH_1"
  | "MONTH_2"
  | "MONTH_3"
  | "MONTH_4"
  | "MONTH_5"
  | "GOAL_REACHED";

export const journalPromptSeedData: { section: SeedJournalSection; order: number; text: string }[] = [
  // Why I'm Doing This
  { section: "WHY_IM_DOING_THIS", order: 1, text: "Current weight and how I feel right now" },
  { section: "WHY_IM_DOING_THIS", order: 2, text: "What changed between v1 and v2?" },
  { section: "WHY_IM_DOING_THIS", order: 3, text: "Why my goal date is my deadline" },
  { section: "WHY_IM_DOING_THIS", order: 4, text: "What does hitting my goal weight mean to my life?" },
  { section: "WHY_IM_DOING_THIS", order: 5, text: "My commitment to myself for this journey" },

  // Month 1
  { section: "MONTH_1", order: 1, text: "Week 1 — weight & notes" },
  { section: "MONTH_1", order: 2, text: "Week 2 — weight & notes" },
  { section: "MONTH_1", order: 3, text: "Week 3 — weight & notes" },
  { section: "MONTH_1", order: 4, text: "Week 4 — month summary" },
  { section: "MONTH_1", order: 5, text: "Biggest win this month" },
  { section: "MONTH_1", order: 6, text: "What I'm still working on" },

  // Month 2
  { section: "MONTH_2", order: 1, text: "Weekly weights (W1 / W2 / W3 / W4)" },
  { section: "MONTH_2", order: 2, text: "Best moment this month" },
  { section: "MONTH_2", order: 3, text: "Hardest moment this month" },
  { section: "MONTH_2", order: 4, text: "How my body is changing" },
  { section: "MONTH_2", order: 5, text: "How my energy and stamina are improving" },

  // Month 3
  { section: "MONTH_3", order: 1, text: "Weekly weights (W1 / W2 / W3 / W4)" },
  { section: "MONTH_3", order: 2, text: "Best moment this month" },
  { section: "MONTH_3", order: 3, text: "Am I on track for my goal date?" },
  { section: "MONTH_3", order: 4, text: "Adjustments I'm making" },
  { section: "MONTH_3", order: 5, text: "What's keeping me motivated" },

  // Month 4
  { section: "MONTH_4", order: 1, text: "Weekly weights (W1 / W2 / W3 / W4)" },
  { section: "MONTH_4", order: 2, text: "Physical changes I notice" },
  { section: "MONTH_4", order: 3, text: "Mental changes I notice" },
  { section: "MONTH_4", order: 4, text: "Workouts that are getting easier" },
  { section: "MONTH_4", order: 5, text: "New challenges I've added" },

  // Month 5 — Final Push
  { section: "MONTH_5", order: 1, text: "Weekly weights (W1 / W2 / W3 / W4)" },
  { section: "MONTH_5", order: 2, text: "How close am I?" },
  { section: "MONTH_5", order: 3, text: "What's driving me across the finish line" },
  { section: "MONTH_5", order: 4, text: "How this journey has changed me" },
  { section: "MONTH_5", order: 5, text: "Who I want to thank" },

  // Goal Reached
  { section: "GOAL_REACHED", order: 1, text: "Date I hit my goal weight" },
  { section: "GOAL_REACHED", order: 2, text: "Total time for this version of the journey" },
  { section: "GOAL_REACHED", order: 3, text: "Total lost across the entire journey" },
  { section: "GOAL_REACHED", order: 4, text: "How I feel right now in this moment" },
  { section: "GOAL_REACHED", order: 5, text: "The single most important habit that got me here" },
  { section: "GOAL_REACHED", order: 6, text: "How I plan to maintain from here" },
  { section: "GOAL_REACHED", order: 7, text: "Message to anyone starting where I started" },
];
