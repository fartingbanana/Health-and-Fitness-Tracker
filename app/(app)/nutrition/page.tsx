import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/db";
import { getCurrentNutritionTarget } from "@/lib/queries";
import { todayDateOnly } from "@/lib/date";

// Reads today's meals live — must not be statically prerendered.
export const dynamic = "force-dynamic";

const MEAL_TYPE_ORDER = ["BREAKFAST", "LUNCH", "DINNER", "SNACK"] as const;
const MEAL_TYPE_LABEL: Record<string, string> = {
  BREAKFAST: "Breakfast",
  LUNCH: "Lunch",
  DINNER: "Dinner",
  SNACK: "Snack",
};

export default async function NutritionPage() {
  const today = todayDateOnly();
  const [meals, target] = await Promise.all([
    prisma.meal.findMany({
      where: { date: today },
      include: { ingredients: { include: { avoidIngredient: true } } },
      orderBy: { createdAt: "asc" },
    }),
    getCurrentNutritionTarget(),
  ]);

  const totals = meals.reduce(
    (acc, m) => ({
      calories: acc.calories + (m.calories ?? 0),
      proteinG: acc.proteinG + (m.proteinG ?? 0),
      fatG: acc.fatG + (m.fatG ?? 0),
      carbG: acc.carbG + (m.carbG ?? 0),
    }),
    { calories: 0, proteinG: 0, fatG: 0, carbG: 0 },
  );

  const mealsByType = new Map<string, typeof meals>();
  for (const meal of meals) {
    mealsByType.set(meal.mealType, [...(mealsByType.get(meal.mealType) ?? []), meal]);
  }

  return (
    <div>
      <PageHeader
        title="Nutrition"
        description="Today's meals against your targets."
        actions={<Button render={<Link href="/nutrition/log">Log a meal</Link>} nativeButton={false} />}
      />

      {target ? (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-base">Today's totals</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <MacroBar label="Calories" value={totals.calories} target={target.calories} unit="kcal" />
            <MacroBar label="Protein" value={totals.proteinG} target={target.proteinG} unit="g" />
            <MacroBar label="Fat" value={totals.fatG} target={target.fatG} unit="g" />
            <MacroBar label="Carbs" value={totals.carbG} target={target.carbG} unit="g" />
          </CardContent>
        </Card>
      ) : null}

      {MEAL_TYPE_ORDER.map((type) => {
        const typeMeals = mealsByType.get(type) ?? [];
        return (
          <Card key={type} className="mb-4">
            <CardHeader>
              <CardTitle className="text-base">{MEAL_TYPE_LABEL[type]}</CardTitle>
            </CardHeader>
            <CardContent>
              {typeMeals.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nothing logged yet.</p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {typeMeals.map((meal) => (
                    <li key={meal.id} className="text-sm">
                      <div className="flex items-baseline justify-between">
                        <span className="font-medium text-foreground">{meal.name || "Meal"}</span>
                        {meal.calories != null ? (
                          <span className="text-muted-foreground">{meal.calories} kcal</span>
                        ) : null}
                      </div>
                      {meal.ingredients.length > 0 ? (
                        <div className="mt-1 flex flex-wrap gap-1.5">
                          {meal.ingredients.map((ing) => (
                            <Badge key={ing.id} variant={ing.avoidIngredient ? "destructive" : "secondary"}>
                              {ing.text}
                              {ing.avoidIngredient ? ` — ${ing.avoidIngredient.name}` : ""}
                            </Badge>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

function MacroBar({ label, value, target, unit }: { label: string; value: number; target: number; unit: string }) {
  const pct = target > 0 ? Math.min(100, (value / target) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-sm">
        <span className="text-foreground">{label}</span>
        <span className="text-muted-foreground">
          {Math.round(value)} / {target} {unit}
        </span>
      </div>
      <Progress value={pct} />
    </div>
  );
}
