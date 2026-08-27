import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getGoal, getLatestWeight, getCurrentNutritionTarget, getNextMilestone } from "@/lib/queries";

// This page reads live data (goal, weight, nutrition target, milestones) — it must never be
// statically prerendered, or logged changes would be frozen at build time until the next deploy.
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [goal, latestWeight, nutritionTarget, nextMilestone] = await Promise.all([
    getGoal(),
    getLatestWeight(),
    getCurrentNutritionTarget(),
    getNextMilestone(),
  ]);

  const currentWeight = latestWeight?.weightLbs ?? goal?.startWeightLbs;
  const totalToLose = goal ? goal.startWeightLbs - goal.goalWeightLbs : 0;
  const lostSoFar = goal && currentWeight != null ? goal.startWeightLbs - currentWeight : 0;
  const progressPct = totalToLose > 0 ? Math.min(100, Math.max(0, (lostSoFar / totalToLose) * 100)) : 0;

  return (
    <div>
      <PageHeader title="Dashboard" description="Your goals and where things stand today." />

      <div className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardDescription>Current weight</CardDescription>
            <CardTitle className="text-3xl">{currentWeight != null ? `${currentWeight} lbs` : "—"}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {goal ? `Started at ${goal.startWeightLbs} lbs, goal ${goal.goalWeightLbs} lbs` : "Set your goal in Settings"}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Progress toward goal</CardDescription>
            <CardTitle className="text-3xl">{lostSoFar > 0 ? `${lostSoFar} lbs lost` : "Just getting started"}</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={progressPct} />
            <p className="mt-2 text-sm text-muted-foreground">{Math.round(progressPct)}% of the way there</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Next milestone</CardDescription>
            <CardTitle className="text-xl">{nextMilestone ? nextMilestone.label : "All milestones reached! 🎉"}</CardTitle>
          </CardHeader>
          {nextMilestone ? (
            <CardContent className="text-sm text-muted-foreground">
              Target: {nextMilestone.targetWeightLbs} lbs
              {nextMilestone.targetDate ? ` by ${nextMilestone.targetDate.toLocaleDateString()}` : ""}
            </CardContent>
          ) : null}
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Daily nutrition target</CardDescription>
            <CardTitle className="text-xl">{nutritionTarget ? `${nutritionTarget.calories} kcal` : "—"}</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {nutritionTarget
              ? `${nutritionTarget.proteinG}g protein · ${nutritionTarget.fatG}g fat · ${nutritionTarget.carbG}g carb`
              : "Set your targets in Settings"}
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <Button nativeButton={false} render={<Link href="/workouts">Log today&apos;s workout</Link>} />
        <Button nativeButton={false} variant="outline" render={<Link href="/nutrition/log">Log a meal</Link>} />
        <Button nativeButton={false} variant="outline" render={<Link href="/weight">Log weight</Link>} />
      </div>
    </div>
  );
}
