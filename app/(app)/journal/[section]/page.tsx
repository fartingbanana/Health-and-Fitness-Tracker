import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { PromptCard } from "@/components/journal/prompt-card";
import { prisma } from "@/lib/db";
import { journalSectionBySlug } from "@/lib/journal";

export default async function JournalSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section: slug } = await params;
  const section = journalSectionBySlug(slug);
  if (!section) notFound();

  const prompts = await prisma.journalPrompt.findMany({
    where: { section: section.value },
    include: { entry: true },
    orderBy: { order: "asc" },
  });

  return (
    <div>
      <PageHeader title={section.label} description="Write as much or as little as you'd like." />
      <Card>
        <CardContent className="flex flex-col gap-6 pt-6">
          {prompts.map((p) => (
            <PromptCard key={p.id} promptId={p.id} text={p.text} initialResponse={p.entry?.response ?? ""} />
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
