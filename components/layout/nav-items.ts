import type { LucideIcon } from "lucide-react";
import { LayoutDashboard, Dumbbell, CalendarRange, Utensils, Scale, BookOpen, Settings } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/overview", label: "Overview", icon: CalendarRange },
  { href: "/nutrition", label: "Nutrition", icon: Utensils },
  { href: "/weight", label: "Weight", icon: Scale },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings },
];
