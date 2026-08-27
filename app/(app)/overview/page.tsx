import { CheckCircle2, Circle } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ReflectionForm } from "@/components/overview/reflection-form";
import { prisma } from "@/lib/db";
import { mondayOf, addDays, todayDateOnly, formatDateOnly, weekdayLabel, weekdayOf } from "@/lib/date";

// Reads this week's logged days live — must not be statically prerendered.
export const dynamic = "force-dynamic";

export default async function OverviewPage() {
  const today = todayDateOnly();
  const weekStart = mondayOf(today);
  const weekEnd = addDays(weekStart, 6);

  const [days, reflection] = await Promise.all([
    prisma.workoutDay.findMany({
      where: { date: { gte: weekStart, lte: weekEnd } },
      include: { exerciseEntries: true },
    }),
    prisma.weeklyReflection.findUnique({ where: { weekStartDate: weekStart } }),
  ]);

  const dayByDate = new Map(days.map((d) => [formatDateOnly(d.date), d]));
  const weekDates = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div>
      <PageHeader
        title="Weekly Overview"
        description={`Week of ${weekStart.toLocaleDateString()} – ${weekEnd.toLocaleDateString()}`}
      />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Habit tracker</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-border">
          {weekDates.map((date) => {
            const iso = formatDateOnly(date);
            const day = dayByDate.get(iso);
            const logged = !!day && (day.exerciseEntries.length > 0 || day.walkDone);
            const isToday = iso === formatDateOnly(today);
            return (
              <div key={iso} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-2">
                  {logged ? (
                    <CheckCircle2 className="size-4 text-primary" />
                  ) : (
                    <Circle className="size-4 text-muted-foreground" />
                  )}
                  <span className={isToday ? "font-medium text-foreground" : "text-foreground"}>
                    {weekdayLabel(weekdayOf(date))}
                  </span>
                  {isToday ? <span className="text-xs text-muted-foreground">(today)</span> : null}
                </div>
                <span className="text-sm text-muted-foreground">
                  {day
                    ? [
                        day.exerciseEntries.length > 0 ? `${day.exerciseEntries.length} exercises` : null,
                        day.walkDone ? "walk done" : null,
                      ]
                        .filter(Boolean)
                        .join(" · ") || "logged"
                    : "not logged"}
                </span>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Weekly reflection</CardTitle>
        </CardHeader>
        <CardContent>
          <ReflectionForm weekStartDate={formatDateOnly(weekStart)} initialNotes={reflection?.notes ?? ""} />
        </CardContent>
      </Card>
    </div>
  );
}
