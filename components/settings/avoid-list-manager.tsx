"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addAvoidIngredient, deleteAvoidIngredient } from "@/app/(app)/settings/actions";

const CATEGORIES = [
  { value: "FILLER_GUM", label: "Filler / gum" },
  { value: "GRAIN_LEGUME", label: "Grain / legume" },
  { value: "ADDED_SUGAR", label: "Added sugar" },
  { value: "SEED_OIL", label: "Seed oil" },
  { value: "CURED_MEAT", label: "Cured meat" },
  { value: "PERSONAL_DISLIKE", label: "Personal dislike" },
  { value: "DAIRY_CAUTION", label: "Dairy (caution)" },
] as const;

export function AvoidListManager({ items }: { items: { id: string; name: string; category: string; note: string | null }[] }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>("PERSONAL_DISLIKE");
  const [note, setNote] = useState("");
  const [pending, startTransition] = useTransition();

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    startTransition(async () => {
      try {
        await addAvoidIngredient({ name: name.trim(), category: category as never, note: note || undefined });
        setName("");
        setNote("");
        toast.success("Added to avoid list");
      } catch (err) {
        console.error(err);
        toast.error("Couldn't add — try again.");
      }
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteAvoidIngredient(id);
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={handleAdd} className="flex flex-wrap items-end gap-3">
        <div className="flex flex-col gap-2">
          <Label htmlFor="avoid-name">Ingredient</Label>
          <Input id="avoid-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Carrageenan" />
        </div>
        <div className="flex flex-col gap-2">
          <Label>Category</Label>
          <Select value={category} onValueChange={(v) => setCategory(v as string)}>
            <SelectTrigger className="w-48">
              <SelectValue>{(value: string | null) => CATEGORIES.find((c) => c.value === value)?.label ?? "Choose…"}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="avoid-note">Note (optional)</Label>
          <Input id="avoid-note" value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
        <Button type="submit" disabled={pending}>
          Add
        </Button>
      </form>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <Badge key={item.id} variant="outline" className="gap-1.5 py-1">
            {item.name}
            <button type="button" onClick={() => handleDelete(item.id)} aria-label={`Remove ${item.name}`}>
              <Trash2 className="size-3" />
            </button>
          </Badge>
        ))}
      </div>
    </div>
  );
}
