"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addNutritionTarget } from "@/app/(app)/settings/actions";

export function NutritionTargetForm({
  initialCalories,
  initialProteinG,
  initialFatG,
  initialCarbG,
}: {
  initialCalories: number;
  initialProteinG: number;
  initialFatG: number;
  initialCarbG: number;
}) {
  const [calories, setCalories] = useState(String(initialCalories));
  const [proteinG, setProteinG] = useState(String(initialProteinG));
  const [fatG, setFatG] = useState(String(initialFatG));
  const [carbG, setCarbG] = useState(String(initialCarbG));
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await addNutritionTarget({
          calories: Number(calories),
          proteinG: Number(proteinG),
          fatG: Number(fatG),
          carbG: Number(carbG),
        });
        toast.success("Nutrition target updated");
      } catch (err) {
        console.error(err);
        toast.error("Couldn't save — try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-2">
        <Label htmlFor="target-calories">Calories</Label>
        <Input id="target-calories" type="number" value={calories} onChange={(e) => setCalories(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="target-protein">Protein (g)</Label>
        <Input id="target-protein" type="number" value={proteinG} onChange={(e) => setProteinG(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="target-fat">Fat (g)</Label>
        <Input id="target-fat" type="number" value={fatG} onChange={(e) => setFatG(e.target.value)} />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="target-carb">Carbs (g)</Label>
        <Input id="target-carb" type="number" value={carbG} onChange={(e) => setCarbG(e.target.value)} />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Update targets"}
      </Button>
    </form>
  );
}
