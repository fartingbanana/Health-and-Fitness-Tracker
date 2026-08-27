import { CheckCircle2, Circle } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeightChart } from "@/components/weight/weight-chart";
import { WeightLogForm } from "@/components/weight/weight-log-form";
import { prisma } from "@/lib/db";
import { getMilestonesWithStatus } from "@/lib/queries";
import { todayDateOnly, formatDateOnly } from "@/lib/date";

// Reads live weight entries/milestone status — must not be statically prerendered.
export const dynamic = "force-dynamic";

export default async function WeightPage() {
  const [entries, milestones] = await Promise.all([
    prisma.weightEntry.findMany({ orderBy: { date: "asc" } }),
    getMilestonesWithStatus(),
  ]);

  const chartData = entries.map((e) => ({ date: formatDateOnly(e.date), weightLbs: e.weightLbs }));

  return (
    <div>
      <PageHeader title="Weight" description="Log your weight and track milestones." />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Log today's weight</CardTitle>
        </CardHeader>
        <CardContent>
          <WeightLogForm today={formatDateOnly(todayDateOnly())} />
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <WeightChart data={chartData} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Milestones</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-border">
          {milestones.map((m) => (
            <div key={m.id} className="flex items-center gap-2 py-2.5">
              {m.achieved ? (
                <CheckCircle2 className="size-4 shrink-0 text-primary" />
              ) : (
                <Circle className="size-4 shrink-0 text-muted-foreground" />
              )}
              <span className={m.achieved ? "text-foreground" : "text-muted-foreground"}>{m.label}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
