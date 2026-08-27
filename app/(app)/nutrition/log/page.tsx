import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { MealForm } from "@/components/nutrition/meal-form";
import { todayDateOnly, formatDateOnly } from "@/lib/date";

export default function LogMealPage() {
  return (
    <div>
      <PageHeader title="Log a meal" description="Today" />
      <Card>
        <CardContent className="pt-6">
          <MealForm date={formatDateOnly(todayDateOnly())} />
        </CardContent>
      </Card>
    </div>
  );
}
