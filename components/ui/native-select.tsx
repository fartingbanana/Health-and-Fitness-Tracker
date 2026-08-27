import * as React from "react";
import { cn } from "@/lib/utils";

// Plain native <select>, styled to match Input/Select — used for long numeric option lists
// (Reps, Weight) where the OS's native picker beats a custom listbox on mobile.
// See DESIGN.md ("Deliberate exception: native <select> for Reps/Weight").
function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      data-slot="native-select"
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2 py-1 text-sm transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export { NativeSelect };
