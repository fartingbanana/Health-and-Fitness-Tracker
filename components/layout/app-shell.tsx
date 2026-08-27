import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { logout } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { SidebarNav, BottomNav } from "./nav-bar";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col md:flex-row">
      <div className="hidden md:flex md:w-56 md:shrink-0 md:flex-col md:border-r md:border-border">
        <SidebarNav />
        <form action={logout} className="mt-auto p-4">
          <Button type="submit" variant="ghost" className="w-full justify-start">
            <LogOut className="size-4" />
            Log out
          </Button>
        </form>
      </div>

      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="mx-auto w-full max-w-3xl px-4 py-6 md:px-8 md:py-10">{children}</div>
      </main>

      <BottomNav />
    </div>
  );
}
