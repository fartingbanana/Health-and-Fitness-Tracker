"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { createMeal } from "@/app/(app)/nutrition/actions";
import { newClientId } from "@/components/workout/types";

const MEAL_TYPES = [
  { value: "BREAKFAST", label: "Breakfast" },
  { value: "LUNCH", label: "Lunch" },
  { value: "DINNER", label: "Dinner" },
  { value: "SNACK", label: "Snack" },
] as const;

export function MealForm({ date }: { date: string }) {
  const [mealType, setMealType] = useState<string>("BREAKFAST");
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");
  const [proteinG, setProteinG] = useState("");
  const [fatG, setFatG] = useState("");
  const [carbG, setCarbG] = useState("");
  const [ingredients, setIngredients] = useState([{ clientId: newClientId(), text: "" }]);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      try {
        await createMeal({
          date,
          mealType: mealType as "BREAKFAST" | "LUNCH" | "DINNER" | "SNACK",
          name: name || undefined,
          calories: calories ? Number(calories) : undefined,
          proteinG: proteinG ? Number(proteinG) : undefined,
          fatG: fatG ? Number(fatG) : undefined,
          carbG: carbG ? Number(carbG) : undefined,
          ingredients: ingredients.map((i) => i.text),
        });
        toast.success("Meal saved");
        router.push("/nutrition");
      } catch (err) {
        console.error(err);
        toast.error("Couldn't save — try again.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label>Meal type</Label>
        <Select value={mealType} onValueChange={(v) => setMealType(v as string)}>
          <SelectTrigger className="w-full">
            <SelectValue>
              {(value: string | null) => MEAL_TYPES.find((mt) => mt.value === value)?.label ?? "Choose a meal type…"}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {MEAL_TYPES.map((mt) => (
              <SelectItem key={mt.value} value={mt.value}>
                {mt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="meal-name">Name</Label>
        <Input id="meal-name" placeholder="e.g. Chicken salad" value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="calories">Calories</Label>
          <Input id="calories" type="number" min={0} value={calories} onChange={(e) => setCalories(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="protein">Protein (g)</Label>
          <Input id="protein" type="number" min={0} value={proteinG} onChange={(e) => setProteinG(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="fat">Fat (g)</Label>
          <Input id="fat" type="number" min={0} value={fatG} onChange={(e) => setFatG(e.target.value)} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="carb">Carbs (g)</Label>
          <Input id="carb" type="number" min={0} value={carbG} onChange={(e) => setCarbG(e.target.value)} />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label>Ingredients</Label>
        <p className="text-xs text-muted-foreground">
          Checked against your avoid-list on save (fillers/gums, seed oils, red/green peppers, etc.).
        </p>
        {ingredients.map((ing, i) => (
          <div key={ing.clientId} className="flex items-center gap-2">
            <Input
              placeholder="e.g. liquid whole eggs"
              value={ing.text}
              onChange={(e) =>
                setIngredients((prev) => prev.map((row) => (row.clientId === ing.clientId ? { ...row, text: e.target.value } : row)))
              }
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={ingredients.length <= 1}
              onClick={() => setIngredients((prev) => prev.filter((row) => row.clientId !== ing.clientId))}
            >
              <X className="size-3.5" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="self-start"
          onClick={() => setIngredients((prev) => [...prev, { clientId: newClientId(), text: "" }])}
        >
          <Plus className="size-3.5" />
          Add ingredient
        </Button>
      </div>

      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save meal"}
      </Button>
    </form>
  );
}
