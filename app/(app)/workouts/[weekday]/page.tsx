import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/layout/page-header";
import { WorkoutDayForm } from "@/components/workout/workout-day-form";
import { parseWeekdaySlug, weekdayLabel, todayDateOnly, formatDateOnly } from "@/lib/date";
import type { SlotState, SlotWithOptions } from "@/components/workout/types";
import { emptyExerciseRow } from "@/components/workout/types";

export default async function WorkoutDayPage({ params }: { params: Promise<{ weekday: string }> }) {
  const { weekday: slug } = await params;
  const weekday = parseWeekdaySlug(slug);
  if (!weekday) notFound();

  const today = todayDateOnly();

  const [slots, existingDay] = await Promise.all([
    prisma.slot.findMany({
      where: { weekday },
      orderBy: { order: "asc" },
      include: { exercises: { where: { archived: false }, orderBy: { variantLabel: "asc" } } },
    }),
    prisma.workoutDay.findUnique({
      where: { date: today },
      include: { exerciseEntries: { include: { sets: true }, orderBy: { order: "asc" } } },
    }),
  ]);

  const slotsWithOptions: SlotWithOptions[] = slots.map((slot) => ({
    id: slot.id,
    name: slot.name,
    order: slot.order,
    exerciseOptions: slot.exercises.map((ex) => ({
      id: ex.id,
      name: ex.name,
      variantLabel: ex.variantLabel,
      defaultSets: ex.defaultSets,
      defaultReps: ex.defaultReps,
      formCue: ex.formCue,
    })),
  }));

  const initialSlotState: SlotState = {};
  for (const slot of slots) {
    const entriesForSlot = (existingDay?.exerciseEntries ?? []).filter((e) => e.slotId === slot.id);
    if (entriesForSlot.length > 0) {
      initialSlotState[slot.id] = entriesForSlot.map((entry) => ({
        clientId: entry.id,
        exerciseId: entry.exerciseId,
        sets:
          entry.sets.length > 0
            ? entry.sets
                .sort((a, b) => a.setNumber - b.setNumber)
                .map((s) => ({ clientId: s.id, setNumber: s.setNumber, reps: s.reps, weightLbs: s.weightLbs }))
            : [{ clientId: `${entry.id}-s1`, setNumber: 1, reps: 10, weightLbs: 45 }],
      }));
    } else {
      initialSlotState[slot.id] = [emptyExerciseRow()];
    }
  }

  return (
    <div>
      <PageHeader title={`${weekdayLabel(weekday)}'s Routine`} description={`Logging for today, ${formatDateOnly(today)}.`} />
      {slots.length === 0 ? (
        <p className="text-sm text-muted-foreground">Rest day — nothing scheduled. Enjoy it, or check Settings to add exercises here.</p>
      ) : (
        <WorkoutDayForm
          date={formatDateOnly(today)}
          weekday={weekday}
          slots={slotsWithOptions}
          initialSlotState={initialSlotState}
          initialMeta={{
            feeling: existingDay?.feeling ?? "",
            walkDone: existingDay?.walkDone ?? false,
            walkMinutes: existingDay?.walkMinutes?.toString() ?? "",
            notes: existingDay?.notes ?? "",
          }}
        />
      )}
    </div>
  );
}
