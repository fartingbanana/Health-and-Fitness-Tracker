"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { saveWeeklyReflection } from "@/app/(app)/overview/actions";

export function ReflectionForm({ weekStartDate, initialNotes }: { weekStartDate: string; initialNotes: string }) {
  const [notes, setNotes] = useState(initialNotes);
  const [pending, startTransition] = useTransition();

  function handleSave() {
    startTransition(async () => {
      await saveWeeklyReflection(weekStartDate, notes);
      toast.success("Reflection saved");
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <Textarea
        placeholder="How did this week go? What worked, what didn't?"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={4}
      />
      <Button onClick={handleSave} disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save reflection"}
      </Button>
    </div>
  );
}
