"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { saveJournalEntry } from "@/app/(app)/journal/actions";

export function PromptCard({ promptId, text, initialResponse }: { promptId: string; text: string; initialResponse: string }) {
  const [response, setResponse] = useState(initialResponse);
  const [pending, startTransition] = useTransition();

  function handleSave() {
    startTransition(async () => {
      await saveJournalEntry(promptId, response);
      toast.success("Saved");
    });
  }

  return (
    <div className="flex flex-col gap-2">
      <Label>{text}</Label>
      <Textarea value={response} onChange={(e) => setResponse(e.target.value)} rows={3} />
      <Button size="sm" variant="outline" className="self-start" onClick={handleSave} disabled={pending}>
        {pending ? "Saving…" : "Save"}
      </Button>
    </div>
  );
}
