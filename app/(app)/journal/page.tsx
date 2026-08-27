import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/db";
import { JOURNAL_SECTIONS } from "@/lib/journal";

// Reads live journal-entry completion counts — must not be statically prerendered.
export const dynamic = "force-dynamic";

export default async function JournalPage() {
  const prompts = await prisma.journalPrompt.findMany({ include: { entry: true } });
  const countsBySection = new Map<string, { total: number; answered: number }>();
  for (const p of prompts) {
    const current = countsBySection.get(p.section) ?? { total: 0, answered: 0 };
    current.total += 1;
    if (p.entry?.response.trim()) current.answered += 1;
    countsBySection.set(p.section, current);
  }

  return (
    <div>
      <PageHeader title="Journal" description="Your reflections, section by section." />
      <div className="grid gap-3 sm:grid-cols-2">
        {JOURNAL_SECTIONS.map((section) => {
          const counts = countsBySection.get(section.value) ?? { total: 0, answered: 0 };
          return (
            <Link key={section.value} href={`/journal/${section.slug}`}>
              <Card className="transition-colors hover:bg-muted/50">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between text-base">
                    {section.label}
                    <Badge variant={counts.answered === counts.total && counts.total > 0 ? "default" : "secondary"}>
                      {counts.answered}/{counts.total}
                    </Badge>
                  </CardTitle>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
