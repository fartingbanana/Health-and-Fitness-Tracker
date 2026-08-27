"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addWeightEntry } from "@/app/(app)/weight/actions";

export function WeightLogForm({ today }: { today: string }) {
  const [date, setDate] = useState(today);
  const [weight, setWeight] = useState("");
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!weight) return;
    startTransition(async () => {
      try {
        await addWeightEntry(date, Number(weight));
        toast.success("Weight logged");
        setWeight("");
        router.refresh();
      } catch (err) {
        console.error(err);
        toast.error("Couldn't save — try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor="weight-date">Date</Label>
        <Input id="weight-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="weight-lbs">Weight (lbs)</Label>
        <Input
          id="weight-lbs"
          type="number"
          step="0.1"
          min={0}
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          required
        />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Log weight"}
      </Button>
    </form>
  );
}
