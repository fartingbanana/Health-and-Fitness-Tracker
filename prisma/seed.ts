import { prisma } from "../lib/db";
import { generateMilestones } from "../lib/milestones";
import { exerciseSeedData } from "./seedData/exercises";
import { journalPromptSeedData } from "./seedData/journalPrompts";
import { avoidListSeedData, defaultNutritionTarget } from "./seedData/avoidList";

async function seedExercises() {
  for (const seedSlot of exerciseSeedData) {
    const slot = await prisma.slot.upsert({
      where: { weekday_name: { weekday: seedSlot.weekday, name: seedSlot.slot } },
      update: { order: seedSlot.order },
      create: { weekday: seedSlot.weekday, name: seedSlot.slot, order: seedSlot.order },
    });

    for (const ex of seedSlot.exercises) {
      await prisma.exercise.upsert({
        where: {
          slotId_variantLabel_name: { slotId: slot.id, variantLabel: ex.variantLabel, name: ex.name },
        },
        update: {
          defaultSets: ex.defaultSets ?? null,
          defaultReps: ex.defaultReps ?? null,
          formCue: ex.formCue,
        },
        create: {
          slotId: slot.id,
          variantLabel: ex.variantLabel,
          name: ex.name,
          defaultSets: ex.defaultSets ?? null,
          defaultReps: ex.defaultReps ?? null,
          formCue: ex.formCue,
          isCustom: false,
        },
      });
    }
  }
  console.log(`Seeded ${exerciseSeedData.length} slots with their exercise variants.`);
}

async function seedJournalPrompts() {
  for (const p of journalPromptSeedData) {
    await prisma.journalPrompt.upsert({
      where: { section_order: { section: p.section, order: p.order } },
      update: { text: p.text },
      create: { section: p.section, order: p.order, text: p.text },
    });
  }
  console.log(`Seeded ${journalPromptSeedData.length} journal prompts.`);
}

async function seedAvoidList() {
  for (const item of avoidListSeedData) {
    await prisma.avoidIngredient.upsert({
      where: { name: item.name },
      update: { category: item.category, note: item.note, aliases: item.aliases ?? [] },
      create: { name: item.name, category: item.category, note: item.note, aliases: item.aliases ?? [] },
    });
  }
  console.log(`Seeded ${avoidListSeedData.length} avoid-list ingredients.`);

  const existingTarget = await prisma.nutritionTarget.findFirst({ orderBy: { effectiveDate: "desc" } });
  if (!existingTarget) {
    await prisma.nutritionTarget.create({
      data: { effectiveDate: new Date(), ...defaultNutritionTarget },
    });
    console.log("Seeded default nutrition target (1700/170/66/100).");
  }
}

async function seedGoalAndMilestones() {
  // Will's confirmed current numbers (see conversation): 250 -> 220 lbs, no goal date set yet.
  const startWeightLbs = 250;
  const goalWeightLbs = 220;
  const goalDate: Date | null = null;

  const goal = await prisma.goal.upsert({
    where: { id: 1 },
    update: { startWeightLbs, goalWeightLbs, goalDate },
    create: { id: 1, startWeightLbs, goalWeightLbs, goalDate },
  });
  console.log(`Goal set: ${goal.startWeightLbs} -> ${goal.goalWeightLbs} lbs.`);

  const existingMilestoneCount = await prisma.milestone.count();
  if (existingMilestoneCount === 0) {
    const generated = generateMilestones(startWeightLbs, goalWeightLbs, goalDate);
    for (const m of generated) {
      await prisma.milestone.create({
        data: {
          type: m.type,
          label: m.label,
          targetWeightLbs: m.targetWeightLbs,
          targetDate: m.targetDate,
          order: m.order,
          achievedDate: m.type === "START" ? new Date() : null,
        },
      });
    }
    console.log(`Generated ${generated.length} milestones.`);
  } else {
    console.log(`Skipped milestone generation — ${existingMilestoneCount} already exist.`);
  }
}

async function main() {
  await seedExercises();
  await seedJournalPrompts();
  await seedAvoidList();
  await seedGoalAndMilestones();
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
