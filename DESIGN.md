# Design system notes

This app exists to fix a specific complaint about the old Excel tracker: fonts and cell styling
drifted across tabs. The fix is structural, not a style guide to remember:

- **One component layer.** All UI chrome (buttons, cards, inputs, dropdowns, badges, tabs,
  dialogs, progress bars) comes from `components/ui/` (shadcn primitives). Pages don't hand-roll
  their own bordered `<div>`s to do a `Card`'s job.
- **One token file.** All color/spacing/radius values live as CSS variables in `app/globals.css`
  and are referenced through Tailwind, in both light and dark mode. No component hardcodes a hex
  value.
- **One font.** Loaded once, in `app/layout.tsx`, via `next/font`.
- **One shell.** Every page under `app/(app)/` renders inside `AppShell` + `PageHeader`
  (`components/layout/`). Nav, spacing, and heading typography are decided once, there, not
  re-decided per page.

## Deliberate exception: native `<select>` for Reps/Weight

The workout-set builder (`components/workout/ExerciseSlotBuilder.tsx`) uses a plain, Tailwind-styled
native `<select>` for the **Reps** (1–20) and **Weight** (5–300 lb, step 5 → 60 options) dropdowns,
instead of the shadcn/Base UI `Select` used everywhere else (Exercise picker, Set #).

This is intentional, not drift: a native `<select>` renders as the OS's scrollable picker on
mobile, which is a much better experience for a 20- or 60-option numeric list than a custom
listbox. If this ever gets "fixed" back to a Radix/Base UI `Select`, that's a regression — check
here first.
