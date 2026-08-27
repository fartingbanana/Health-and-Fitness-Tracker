// Generates milestone checkpoints between a start weight and a goal weight, following the
// pattern in the retired skills/_archive/weight-loss-tracker-skill.skill's
// references/milestones.md: alternating "N lbs lost" checkpoints (every 5 lbs) and "under
// round number" checkpoints, a start marker, and a final goal-reached marker. Optionally adds
// "month complete" markers estimated along a linear glide path when a goal date is set.
//
// Used both by prisma/seed.ts (initial seed) and from the Settings page's
// "regenerate milestones" action when the goal changes.

export type GeneratedMilestone = {
  type: "START" | "LBS_LOST" | "UNDER_WEIGHT" | "MONTH_COMPLETE" | "GOAL_REACHED";
  label: string;
  targetWeightLbs: number;
  targetDate?: Date;
  order: number;
};

export function generateMilestones(
  startWeightLbs: number,
  goalWeightLbs: number,
  goalDate?: Date | null,
  startDate: Date = new Date(),
): GeneratedMilestone[] {
  const totalToLose = startWeightLbs - goalWeightLbs;
  const milestones: { targetWeightLbs: number; type: GeneratedMilestone["type"]; label: string; targetDate?: Date }[] = [];

  milestones.push({
    targetWeightLbs: startWeightLbs,
    type: "START",
    label: `Journey started — ${startWeightLbs} lbs`,
  });

  if (totalToLose > 0) {
    // "N lbs lost" checkpoints every 5 lbs, stopping before the goal itself (goal gets its own marker).
    for (let n = 5; n < totalToLose; n += 5) {
      const remaining = totalToLose - n;
      const label = remaining <= 10 ? `${n} lbs lost! (only ${remaining} to go)` : `${n} lbs lost!`;
      milestones.push({ targetWeightLbs: startWeightLbs - n, type: "LBS_LOST", label });
    }

    // "Under X lbs" round-number checkpoints for every multiple of 5 strictly between start and
    // goal that isn't already covered by an "N lbs lost" marker above.
    const lbsLostWeights = new Set(milestones.filter((m) => m.type === "LBS_LOST").map((m) => m.targetWeightLbs));
    const firstRoundBelowStart = Math.floor((startWeightLbs - 1) / 5) * 5;
    for (let roundWeight = firstRoundBelowStart; roundWeight > goalWeightLbs; roundWeight -= 5) {
      if (lbsLostWeights.has(roundWeight)) continue;
      const nearGoal = roundWeight - goalWeightLbs <= 5;
      milestones.push({
        targetWeightLbs: roundWeight,
        type: "UNDER_WEIGHT",
        label: nearGoal ? `Under ${roundWeight} lbs — almost there` : `Under ${roundWeight} lbs`,
      });
    }
  }

  // Month-complete markers along a linear glide path from start to goal, only if a goal date is set.
  if (goalDate && totalToLose > 0) {
    const msPerMonth = 1000 * 60 * 60 * 24 * 30.44;
    const totalMonths = Math.round((goalDate.getTime() - startDate.getTime()) / msPerMonth);
    for (let month = 1; month < totalMonths; month++) {
      const fraction = month / totalMonths;
      const estimatedWeight = Math.round(startWeightLbs - totalToLose * fraction);
      const targetDate = new Date(startDate.getTime() + month * msPerMonth);
      milestones.push({
        targetWeightLbs: estimatedWeight,
        type: "MONTH_COMPLETE",
        label: `Month ${month} complete (~${estimatedWeight} lbs)`,
        targetDate,
      });
    }
  }

  milestones.push({
    targetWeightLbs: goalWeightLbs,
    type: "GOAL_REACHED",
    label: `GOAL REACHED — ${goalWeightLbs} lbs! 🎉`,
  });

  // Sort descending by target weight (closest to start first), tie-broken so START leads and
  // GOAL_REACHED trails, then assign sequential order.
  milestones.sort((a, b) => {
    if (a.type === "START") return -1;
    if (b.type === "START") return 1;
    if (a.type === "GOAL_REACHED") return 1;
    if (b.type === "GOAL_REACHED") return -1;
    return b.targetWeightLbs - a.targetWeightLbs;
  });

  return milestones.map((m, i) => ({ ...m, order: i }));
}
