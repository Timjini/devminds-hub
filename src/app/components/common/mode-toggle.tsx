"use client";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { setTheme } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <button
          type="button"
          aria-label="Toggle theme"
          className="relative flex items-center justify-center p-2.5 md:p-3 rounded-full bg-stone-900/80 dark:bg-stone-100/10 backdrop-blur-sm border border-stone-700/50 dark:border-stone-500/30 hover:border-red-600 dark:hover:border-red-600 transition-all focus:outline-none"
        >
          <Sun className="w-5 h-5 text-stone-200 dark:text-stone-300 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute w-5 h-5 text-stone-200 dark:text-stone-300 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="mt-2 bg-stone-950/90 backdrop-blur-md border border-stone-800 text-stone-200 rounded-xl p-1 shadow-2xl z-50 min-w-[8rem]"
      >
        <DropdownMenuItem
          onClick={() => setTheme("light")}
          className="cursor-pointer font-aldrich text-xs uppercase tracking-wider rounded-lg px-3 py-2 focus:bg-brand-primary focus:text-white transition-colors"
        >
          Light
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("dark")}
          className="cursor-pointer font-aldrich text-xs uppercase tracking-wider rounded-lg px-3 py-2 focus:bg-brand-primary focus:text-white transition-colors"
        >
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setTheme("system")}
          className="cursor-pointer font-aldrich text-xs uppercase tracking-wider rounded-lg px-3 py-2 focus:bg-brand-primary focus:text-white transition-colors"
        >
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}