// Transcribed from the retired skills/_archive/weight-loss-tracker-skill.skill's
// references/exercises.md (Planet Fitness, 7-day / 4-slot / A-B-C library).

export type SeedExercise = {
  variantLabel: "A" | "B" | "C";
  name: string;
  defaultSets?: number;
  defaultReps?: number;
  formCue: string;
};

export type SeedSlot = {
  weekday:
    | "MONDAY"
    | "TUESDAY"
    | "WEDNESDAY"
    | "THURSDAY"
    | "FRIDAY"
    | "SATURDAY"
    | "SUNDAY";
  slot: string;
  order: number;
  exercises: SeedExercise[];
};

export const exerciseSeedData: SeedSlot[] = [
  // ---------------- Monday — Upper Body Strength ----------------
  {
    weekday: "MONDAY",
    slot: "Chest",
    order: 1,
    exercises: [
      { variantLabel: "A", name: "Chest Press Machine", defaultSets: 3, defaultReps: 12, formCue: "Seat at chest height. Slow return." },
      { variantLabel: "B", name: "Dumbbell Bench Press", defaultSets: 3, defaultReps: 10, formCue: "Lower to chest, press up and in." },
      { variantLabel: "C", name: "Cable Chest Fly", defaultSets: 3, defaultReps: 12, formCue: "Arms wide, squeeze at center." },
    ],
  },
  {
    weekday: "MONDAY",
    slot: "Back",
    order: 2,
    exercises: [
      { variantLabel: "A", name: "Seated Cable Row", defaultSets: 3, defaultReps: 12, formCue: "Squeeze shoulder blades at finish." },
      { variantLabel: "B", name: "Lat Pulldown Machine", defaultSets: 3, defaultReps: 12, formCue: "Pull to upper chest, lean back slightly." },
      { variantLabel: "C", name: "Assisted Pull-Up Machine", defaultSets: 3, defaultReps: 8, formCue: "Full range — chin over bar at top." },
    ],
  },
  {
    weekday: "MONDAY",
    slot: "Shoulders",
    order: 3,
    exercises: [
      { variantLabel: "A", name: "Shoulder Press Machine", defaultSets: 3, defaultReps: 12, formCue: "Don't lock out — keep tension on delts." },
      { variantLabel: "B", name: "DB Lateral Raise", defaultSets: 3, defaultReps: 15, formCue: "Light weight, raise to shoulder height only." },
      { variantLabel: "C", name: "Arnold Press", defaultSets: 3, defaultReps: 10, formCue: "Rotate palms as you press — full delt coverage." },
    ],
  },
  {
    weekday: "MONDAY",
    slot: "Arms & Core",
    order: 4,
    exercises: [
      { variantLabel: "A", name: "Tricep Pushdown + DB Curl", defaultSets: 3, defaultReps: 12, formCue: "Superset back to back." },
      { variantLabel: "B", name: "Overhead Tricep Ext + Hammer Curl", defaultSets: 3, defaultReps: 12, formCue: "Keep elbows tucked on extension." },
      { variantLabel: "C", name: "Dip Machine + Preacher Curl", defaultSets: 3, defaultReps: 12, formCue: "Great Planet Fitness machines for both." },
    ],
  },

  // ---------------- Tuesday — Walk + Cardio + Core ----------------
  {
    weekday: "TUESDAY",
    slot: "Walk",
    order: 1,
    exercises: [
      { variantLabel: "A", name: "Treadmill Walk 2% Incline (2 mi / ~30 min)", formCue: "Pace 3.5–4.0 mph." },
      { variantLabel: "B", name: "Outdoor Walk (2 mi / ~35 min)", formCue: "Varied terrain works stabilizer muscles." },
      { variantLabel: "C", name: "Incline Treadmill Walk 6% (2 mi / ~28 min)", formCue: "Burns significantly more calories." },
    ],
  },
  {
    weekday: "TUESDAY",
    slot: "Cardio",
    order: 2,
    exercises: [
      { variantLabel: "A", name: "Stationary Bike (20 min)", formCue: "Level 8–12, steady pace, HR 120–135." },
      { variantLabel: "B", name: "Elliptical (20 min)", formCue: "Arms engaged, long smooth stride." },
      { variantLabel: "C", name: "Stair Climber (15 min)", formCue: "Great glute and cardio burn." },
    ],
  },
  {
    weekday: "TUESDAY",
    slot: "Flexibility",
    order: 3,
    exercises: [
      { variantLabel: "A", name: "Full Body Stretch (10 min)", formCue: "Quads, hamstrings, hips, chest, shoulders — 30 sec each." },
      { variantLabel: "B", name: "Foam Rolling (10 min)", formCue: "IT band, quads, upper back. Slow on tight spots." },
      { variantLabel: "C", name: "Stretching Area (10 min)", formCue: "Focus on whatever feels tightest today." },
    ],
  },
  {
    weekday: "TUESDAY",
    slot: "Core",
    order: 4,
    exercises: [
      { variantLabel: "A", name: "Plank Hold", defaultSets: 3, formCue: "45 sec/side. Straight body, core braced, breathe normally." },
      { variantLabel: "B", name: "Ab Machine", defaultSets: 3, defaultReps: 15, formCue: "Controlled movement — exhale at the top." },
      { variantLabel: "C", name: "Dead Bug", defaultSets: 3, defaultReps: 10, formCue: "Lower back flat to floor throughout." },
    ],
  },

  // ---------------- Wednesday — Lower Body Strength ----------------
  {
    weekday: "WEDNESDAY",
    slot: "Quads",
    order: 1,
    exercises: [
      { variantLabel: "A", name: "Leg Press Machine", defaultSets: 3, defaultReps: 12, formCue: "Feet shoulder-width, don't lock knees at top." },
      { variantLabel: "B", name: "Goblet Squat", defaultSets: 3, defaultReps: 12, formCue: "DB at chest, squat deep, drive through heels." },
      { variantLabel: "C", name: "Hack Squat Machine", defaultSets: 3, defaultReps: 10, formCue: "Great quad isolation with back support." },
    ],
  },
  {
    weekday: "WEDNESDAY",
    slot: "Hamstrings",
    order: 2,
    exercises: [
      { variantLabel: "A", name: "Leg Curl Machine", defaultSets: 3, defaultReps: 12, formCue: "Slow and controlled — squeeze at top." },
      { variantLabel: "B", name: "Romanian Deadlift (DB)", defaultSets: 3, defaultReps: 12, formCue: "Hinge at hips, feel the hamstring stretch." },
      { variantLabel: "C", name: "Good Morning (Smith)", defaultSets: 3, defaultReps: 12, formCue: "Light weight, hinge to parallel, return slow." },
    ],
  },
  {
    weekday: "WEDNESDAY",
    slot: "Glutes",
    order: 3,
    exercises: [
      { variantLabel: "A", name: "Hip Abductor Machine", defaultSets: 3, defaultReps: 15, formCue: "Slow and controlled each rep." },
      { variantLabel: "B", name: "DB Reverse Lunge", defaultSets: 3, defaultReps: 10, formCue: "Back knee hovers above floor, chest tall." },
      { variantLabel: "C", name: "Glute Kickback Machine", defaultSets: 3, defaultReps: 12, formCue: "Squeeze glute hard at top." },
    ],
  },
  {
    weekday: "WEDNESDAY",
    slot: "Calves & Flex",
    order: 4,
    exercises: [
      { variantLabel: "A", name: "Seated Calf Raise", defaultSets: 3, defaultReps: 20, formCue: "Full range — pause and squeeze at top." },
      { variantLabel: "B", name: "Standing Calf Raise (DB)", defaultSets: 3, defaultReps: 15, formCue: "Single leg optional for more challenge." },
      { variantLabel: "C", name: "Calf Raise + Hip Flexor", defaultSets: 3, defaultReps: 15, formCue: "Calves then kneel for hip flexor stretch (30s)." },
    ],
  },

  // ---------------- Thursday — Walk + Cardio + Stamina ----------------
  {
    weekday: "THURSDAY",
    slot: "Walk",
    order: 1,
    exercises: [
      { variantLabel: "A", name: "Treadmill Walk (2 mi / ~30 min)", formCue: "Slightly faster than Tuesday if energy allows." },
      { variantLabel: "B", name: "Outdoor Walk (2 mi / ~35 min)", formCue: "Different route — keep it fresh." },
      { variantLabel: "C", name: "Incline Treadmill 7% (2 mi / ~28 min)", formCue: "Push the incline today." },
    ],
  },
  {
    weekday: "THURSDAY",
    slot: "Cardio",
    order: 2,
    exercises: [
      { variantLabel: "A", name: "Elliptical (20 min)", formCue: "Different machine than Tuesday." },
      { variantLabel: "B", name: "Rowing Machine (18 min)", formCue: "Full body — great for stamina and posture." },
      { variantLabel: "C", name: "Bike Intervals (20 min)", formCue: "30 sec hard / 90 sec easy × 8 rounds." },
    ],
  },
  {
    weekday: "THURSDAY",
    slot: "Flexibility",
    order: 3,
    exercises: [
      { variantLabel: "A", name: "Lower Body Stretch (12 min)", formCue: "Quads, hamstrings, calves, hip flexors." },
      { variantLabel: "B", name: "Upper Body Stretch (12 min)", formCue: "Chest opener, lats, shoulders, triceps." },
      { variantLabel: "C", name: "Yoga Flow (15 min)", formCue: "YouTube 10–15 min beginner yoga." },
    ],
  },
  {
    weekday: "THURSDAY",
    slot: "Stamina Finisher",
    order: 4,
    exercises: [
      { variantLabel: "A", name: "Treadmill Intervals (10 min)", formCue: "1 min brisk walk / 1 min jog × 5 rounds." },
      { variantLabel: "B", name: "Bike Sprints (10 min)", formCue: "20 sec hard / 40 sec easy × 10 rounds." },
      { variantLabel: "C", name: "Elliptical Surge (10 min)", formCue: "Increase resistance every 2 min, then drop." },
    ],
  },

  // ---------------- Friday — Full Body Strength ----------------
  {
    weekday: "FRIDAY",
    slot: "Compound Push",
    order: 1,
    exercises: [
      { variantLabel: "A", name: "Smith Machine Squat to Press", defaultSets: 3, defaultReps: 10, formCue: "Squat down, explode up and press overhead." },
      { variantLabel: "B", name: "DB Thruster", defaultSets: 3, defaultReps: 10, formCue: "DBs at shoulders, squat deep, press as you stand." },
      { variantLabel: "C", name: "Leg Press + Chest Press Superset", defaultSets: 3, defaultReps: 10, formCue: "Superset — lower then upper, no rest between." },
    ],
  },
  {
    weekday: "FRIDAY",
    slot: "Compound Pull",
    order: 2,
    exercises: [
      { variantLabel: "A", name: "Single-Arm DB Row", defaultSets: 3, defaultReps: 10, formCue: "Brace on bench, pull elbow past hip." },
      { variantLabel: "B", name: "Cable Row Wide Grip", defaultSets: 3, defaultReps: 12, formCue: "Hits upper back and rear delts differently." },
      { variantLabel: "C", name: "Pull-Up + Seated Row Superset", defaultSets: 3, formCue: "8 pull-ups + 12 rows. Vertical then horizontal pull back to back." },
    ],
  },
  {
    weekday: "FRIDAY",
    slot: "Lower Burn",
    order: 3,
    exercises: [
      { variantLabel: "A", name: "DB Reverse Lunge", defaultSets: 3, defaultReps: 10, formCue: "Alternating — great balance and single-leg strength." },
      { variantLabel: "B", name: "Sumo Squat (DB)", defaultSets: 3, defaultReps: 12, formCue: "Wide stance, toes out, DB between legs." },
      { variantLabel: "C", name: "Step-Ups (bench)", defaultSets: 3, defaultReps: 10, formCue: "Drive through the heel of the top leg." },
    ],
  },
  {
    weekday: "FRIDAY",
    slot: "Core & Flex",
    order: 4,
    exercises: [
      { variantLabel: "A", name: "Cable Woodchop + Plank", defaultSets: 3, defaultReps: 12, formCue: "Rotational core (3x12) then static plank hold (45s)." },
      { variantLabel: "B", name: "Ab Machine + Hamstring Stretch", defaultSets: 3, defaultReps: 15, formCue: "Machine crunch (3x15) then full stretch (30s)." },
      { variantLabel: "C", name: "Dead Bug + Pigeon Pose", defaultSets: 3, defaultReps: 10, formCue: "Core stability (3x10 ea) + deep hip release (30s)." },
    ],
  },

  // ---------------- Saturday — Walk + Active Recovery ----------------
  {
    weekday: "SATURDAY",
    slot: "Walk",
    order: 1,
    exercises: [
      { variantLabel: "A", name: "Outdoor Scenic Walk (2+ mi)", formCue: "Podcast, music, or fresh air. Easy pace." },
      { variantLabel: "B", name: "Easy Treadmill Walk (2 mi)", formCue: "1% incline, conversational pace." },
      { variantLabel: "C", name: "Nature Trail (2+ mi)", formCue: "Varied terrain, easy on the mind." },
    ],
  },
  {
    weekday: "SATURDAY",
    slot: "Full Stretch",
    order: 2,
    exercises: [
      { variantLabel: "A", name: "Head-to-Toe Stretch (15–20 min)", formCue: "Neck to calves — hold 30 sec each." },
      { variantLabel: "B", name: "Foam Roll + Stretch (15–20 min)", formCue: "Roll first to release, then stretch." },
      { variantLabel: "C", name: "Recovery Yoga Video (15–20 min)", formCue: "Search 'yoga for recovery' on YouTube." },
    ],
  },
  {
    weekday: "SATURDAY",
    slot: "Mobility",
    order: 3,
    exercises: [
      { variantLabel: "A", name: "Hip Circles + Leg Swings (10 min)", formCue: "Dynamic mobility — great for joint health." },
      { variantLabel: "B", name: "Band Work (10 min)", formCue: "Pull-aparts, clamshells, monster walks." },
      { variantLabel: "C", name: "Bodyweight Flow (10 min)", formCue: "Cat-cow, world's greatest stretch, deep squat hold." },
    ],
  },
  {
    weekday: "SATURDAY",
    slot: "Mindset & Prep",
    order: 4,
    exercises: [
      { variantLabel: "A", name: "Journal + Set Intentions", formCue: "Review wins, what was hard, plan meals." },
      { variantLabel: "B", name: "Meal Prep for the Week", formCue: "Pre-logging your meals ahead of time makes hitting your target much easier." },
      { variantLabel: "C", name: "Progress Photo + Measurements", formCue: "Same outfit, same lighting, same time of day." },
    ],
  },

  // ---------------- Sunday — Full Rest Day ----------------
  {
    weekday: "SUNDAY",
    slot: "Full Rest",
    order: 1,
    exercises: [
      { variantLabel: "A", name: "Meal Prep + Log Weight", formCue: "Best day to prep proteins and veggies." },
      { variantLabel: "B", name: "Sleep In + Recover", formCue: "Growth hormone peaks during deep sleep." },
      { variantLabel: "C", name: "Reflect + Reset", formCue: "Read, plan, visualize progress toward your goal." },
    ],
  },
];
