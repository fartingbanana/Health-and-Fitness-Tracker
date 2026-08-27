"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateGoalAndRegenerateMilestones } from "@/app/(app)/settings/actions";

export function GoalForm({
  initialStartWeight,
  initialGoalWeight,
  initialGoalDate,
}: {
  initialStartWeight: number;
  initialGoalWeight: number;
  initialGoalDate: string; // "" if unset
}) {
  const [startWeight, setStartWeight] = useState(String(initialStartWeight));
  const [goalWeight, setGoalWeight] = useState(String(initialGoalWeight));
  const [goalDate, setGoalDate] = useState(initialGoalDate);
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await updateGoalAndRegenerateMilestones({
          startWeightLbs: Number(startWeight),
          goalWeightLbs: Number(goalWeight),
          goalDate: goalDate || undefined,
        });
        toast.success("Goal saved — milestones regenerated");
      } catch (err) {
        console.error(err);
        toast.error("Couldn't save — try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor="start-weight">Start weight (lbs)</Label>
        <Input id="start-weight" type="number" step="0.1" value={startWeight} onChange={(e) => setStartWeight(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="goal-weight">Goal weight (lbs)</Label>
        <Input id="goal-weight" type="number" step="0.1" value={goalWeight} onChange={(e) => setGoalWeight(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="goal-date">Goal date (optional)</Label>
        <Input id="goal-date" type="date" value={goalDate} onChange={(e) => setGoalDate(e.target.value)} />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save & regenerate milestones"}
      </Button>
    </form>
  );
}
