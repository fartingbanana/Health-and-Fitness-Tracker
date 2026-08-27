import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/db";
import { WEEKDAYS, weekdayLabel, weekdaySlug, weekdayOf, todayDateOnly } from "@/lib/date";

// Reads the live exercise library — must not be statically prerendered.
export const dynamic = "force-dynamic";

export default async function WorkoutsPage() {
  const slots = await prisma.slot.findMany({ orderBy: [{ weekday: "asc" }, { order: "asc" } ] });
  const slotsByWeekday = new Map<string, typeof slots>();
  for (const slot of slots) {
    slotsByWeekday.set(slot.weekday, [...(slotsByWeekday.get(slot.weekday) ?? []), slot]);
  }

  const today = weekdayOf(todayDateOnly());

  return (
    <div>
      <PageHeader title="Workout Routine" description="Pick a day to view or log its routine." />
      <div className="grid gap-3 sm:grid-cols-2">
        {WEEKDAYS.map((weekday) => {
          const daySlots = slotsByWeekday.get(weekday) ?? [];
          return (
            <Link key={weekday} href={`/workouts/${weekdaySlug(weekday)}`}>
              <Card className="transition-colors hover:bg-muted/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    {weekdayLabel(weekday)}
                    {weekday === today ? <Badge>Today</Badge> : null}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {daySlots.length > 0 ? daySlots.map((s) => s.name).join(" · ") : "Rest / recovery"}
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
