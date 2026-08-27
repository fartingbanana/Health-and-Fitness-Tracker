import { prisma } from "@/lib/db";
import type { Milestone } from "@/lib/generated/prisma/client";

export async function getGoal() {
  return prisma.goal.findUnique({ where: { id: 1 } });
}

export async function getLatestWeight() {
  return prisma.weightEntry.findFirst({ orderBy: { date: "desc" } });
}

export async function getCurrentNutritionTarget() {
  return prisma.nutritionTarget.findFirst({ orderBy: { effectiveDate: "desc" } });
}

export type MilestoneWithStatus = Milestone & { achieved: boolean };

/** Milestone achievement is computed from the latest weight/date, never hand-toggled. */
export async function getMilestonesWithStatus(): Promise<MilestoneWithStatus[]> {
  const [milestones, latestWeight] = await Promise.all([
    prisma.milestone.findMany({ orderBy: { order: "asc" } }),
    getLatestWeight(),
  ]);

  const today = new Date();
  const currentWeight = latestWeight?.weightLbs;

  return milestones.map((m) => {
    let achieved = false;
    if (m.type === "START") {
      achieved = true;
    } else if (m.type === "MONTH_COMPLETE") {
      achieved = m.targetDate ? today >= m.targetDate : false;
    } else {
      // LBS_LOST, UNDER_WEIGHT, GOAL_REACHED are all "reached this weight or lower"
      achieved = currentWeight != null && currentWeight <= m.targetWeightLbs;
    }
    return { ...m, achieved };
  });
}

export async function getNextMilestone(): Promise<MilestoneWithStatus | undefined> {
  const milestones = await getMilestonesWithStatus();
  return milestones.find((m) => !m.achieved);
}
