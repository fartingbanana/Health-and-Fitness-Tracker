// Transcribed from .claude/skills/nutrition-routine/SKILL.md's "Limit or avoid" section.

export type SeedAvoidCategory =
  | "FILLER_GUM"
  | "GRAIN_LEGUME"
  | "ADDED_SUGAR"
  | "SEED_OIL"
  | "CURED_MEAT"
  | "PERSONAL_DISLIKE"
  | "DAIRY_CAUTION";

export const avoidListSeedData: {
  name: string;
  category: SeedAvoidCategory;
  note?: string;
  aliases?: string[];
}[] = [
  // Fillers, gums & additives
  { name: "Xanthan gum", category: "FILLER_GUM", aliases: ["xanthan"] },
  { name: "Guar gum", category: "FILLER_GUM", aliases: ["guar"] },
  { name: "Carrageenan", category: "FILLER_GUM" },
  { name: "Cellulose gum", category: "FILLER_GUM", aliases: ["cellulose"] },
  { name: "Maltodextrin", category: "FILLER_GUM" },
  { name: "Modified food starch", category: "FILLER_GUM", aliases: ["modified starch"] },
  { name: "Soy lecithin", category: "FILLER_GUM", aliases: ["lecithin"] },
  { name: "MSG", category: "FILLER_GUM", aliases: ["monosodium glutamate", "autolyzed yeast extract"] },
  { name: "Artificial flavors", category: "FILLER_GUM", aliases: ["artificial flavor"] },
  { name: "TBHQ", category: "FILLER_GUM" },
  { name: "BHA", category: "FILLER_GUM" },
  { name: "BHT", category: "FILLER_GUM" },
  { name: "Sucralose", category: "FILLER_GUM" },
  { name: "Aspartame", category: "FILLER_GUM" },
  { name: "Acesulfame potassium", category: "FILLER_GUM", aliases: ["ace-k", "acesulfame k"] },

  // Grains & legumes
  { name: "Wheat", category: "GRAIN_LEGUME" },
  { name: "Rice", category: "GRAIN_LEGUME" },
  { name: "Oats", category: "GRAIN_LEGUME" },
  { name: "Corn", category: "GRAIN_LEGUME" },
  { name: "Barley", category: "GRAIN_LEGUME" },
  { name: "Quinoa", category: "GRAIN_LEGUME" },
  { name: "Beans", category: "GRAIN_LEGUME" },
  { name: "Lentils", category: "GRAIN_LEGUME" },
  { name: "Peanuts", category: "GRAIN_LEGUME", aliases: ["peanut"] },
  { name: "Soy", category: "GRAIN_LEGUME", aliases: ["tofu", "edamame", "soy protein isolate"] },

  // Sugars & sweeteners
  { name: "Cane sugar", category: "ADDED_SUGAR", aliases: ["sugar"] },
  { name: "High-fructose corn syrup", category: "ADDED_SUGAR", aliases: ["hfcs"] },
  { name: "Agave", category: "ADDED_SUGAR", aliases: ["agave nectar", "agave syrup"] },
  { name: "Honey", category: "ADDED_SUGAR", note: "Caution, not a hard avoid — go light given the low-carb target." },
  { name: "Maple syrup", category: "ADDED_SUGAR", note: "Caution, not a hard avoid — go light given the low-carb target." },

  // Refined seed oils
  { name: "Soybean oil", category: "SEED_OIL" },
  { name: "Canola oil", category: "SEED_OIL" },
  { name: "Corn oil", category: "SEED_OIL" },
  { name: "Cottonseed oil", category: "SEED_OIL" },
  { name: "Sunflower oil", category: "SEED_OIL" },
  { name: "Safflower oil", category: "SEED_OIL" },

  // Cured/processed meats
  { name: "Nitrite-cured deli meat", category: "CURED_MEAT", note: "Nitrate-free/uncured versions or fresh-cooked cuts are fine.", aliases: ["deli meat", "cured meat"] },
  { name: "Bacon with added nitrites/sugar cure", category: "CURED_MEAT", note: "Nitrate-free/uncured bacon is fine.", aliases: ["bacon"] },

  // Personal dislikes (not nutrition rules)
  { name: "Red bell pepper", category: "PERSONAL_DISLIKE", note: "Personal preference, not a nutrition rule. Yellow/orange bell peppers are fine." },
  { name: "Green bell pepper", category: "PERSONAL_DISLIKE", note: "Personal preference, not a nutrition rule. Yellow/orange bell peppers are fine." },

  // Dairy — optional exception, not a hard rule
  { name: "Milk", category: "DAIRY_CAUTION", note: "Optional exception, not a hard rule — check before defaulting to it." },
  { name: "Cheese", category: "DAIRY_CAUTION", note: "Optional exception, not a hard rule — check before defaulting to it." },
  { name: "Yogurt", category: "DAIRY_CAUTION", note: "Optional exception, not a hard rule — check before defaulting to it." },
];

export const defaultNutritionTarget = {
  calories: 1700,
  proteinG: 170,
  fatG: 66,
  carbG: 100,
};
