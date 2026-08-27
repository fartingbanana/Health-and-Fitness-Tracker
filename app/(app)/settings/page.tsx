import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GoalForm } from "@/components/settings/goal-form";
import { NutritionTargetForm } from "@/components/settings/nutrition-target-form";
import { AvoidListManager } from "@/components/settings/avoid-list-manager";
import { ExerciseLibraryManager } from "@/components/settings/exercise-library-manager";
import { prisma } from "@/lib/db";
import { getGoal, getCurrentNutritionTarget } from "@/lib/queries";
import { formatDateOnly } from "@/lib/date";

// Reads/edits live config (goal, targets, avoid list, exercise library) — must not be
// statically prerendered, or edits wouldn't show until the next deploy.
export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const [goal, nutritionTarget, avoidList, slots] = await Promise.all([
    getGoal(),
    getCurrentNutritionTarget(),
    prisma.avoidIngredient.findMany({ orderBy: { name: "asc" } }),
    prisma.slot.findMany({
      orderBy: [{ weekday: "asc" }, { order: "asc" }],
      include: { exercises: { orderBy: { variantLabel: "asc" } } },
    }),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Settings" description="Your goal, nutrition targets, avoid list, and exercise library." />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Goal</CardTitle>
        </CardHeader>
        <CardContent>
          <GoalForm
            initialStartWeight={goal?.startWeightLbs ?? 0}
            initialGoalWeight={goal?.goalWeightLbs ?? 0}
            initialGoalDate={goal?.goalDate ? formatDateOnly(goal.goalDate) : ""}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Nutrition targets</CardTitle>
        </CardHeader>
        <CardContent>
          <NutritionTargetForm
            initialCalories={nutritionTarget?.calories ?? 1700}
            initialProteinG={nutritionTarget?.proteinG ?? 170}
            initialFatG={nutritionTarget?.fatG ?? 66}
            initialCarbG={nutritionTarget?.carbG ?? 100}
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Avoid list</CardTitle>
        </CardHeader>
        <CardContent>
          <AvoidListManager items={avoidList} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Exercise library</CardTitle>
        </CardHeader>
        <CardContent>
          <ExerciseLibraryManager slots={slots} />
        </CardContent>
      </Card>
    </div>
  );
}
