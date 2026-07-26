"use client";

import React from "react";
import { useUIStore } from "@/stores/ui-store";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import { Avatar } from "@/components/ui/Avatar";
import {
  Command,
  Moon,
  Sun,
  PanelRight,
  Bell,
  ChevronDown,
} from "lucide-react";

export function TopBar() {
  const {
    theme,
    toggleTheme,
    setCommandPaletteOpen,
    setAssistantPanelOpen,
    assistantPanelOpen,
  } = useUIStore();

  return (
    <header className="h-16 border-b border-border bg-surface/50 backdrop-blur-xl flex items-center justify-between px-6 shrink-0">
      {/* Left: Search */}
      <div className="flex-1 max-w-md">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="glass-input w-full flex items-center gap-3 text-left text-sm text-muted-foreground cursor-pointer"
        >
          <Command className="h-4 w-4" />
          <span>Search meetings, documents, or type a command...</span>
          <kbd className="ml-auto px-1.5 py-0.5 rounded bg-muted text-xs font-mono">⌘K</kbd>
        </button>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 ml-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl hover:bg-accent text-muted-foreground hover:text-foreground transition-all"
        >
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          onClick={() => setAssistantPanelOpen(!assistantPanelOpen)}
          className="p-2 rounded-xl hover:bg-accent text-muted-foreground hover:text-foreground transition-all relative"
        >
          <PanelRight className="h-4 w-4" />
        </button>

        <button className="p-2 rounded-xl hover:bg-accent text-muted-foreground hover:text-foreground transition-all relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary" />
        </button>

        <div className="flex items-center gap-2 ml-2 pl-4 border-l border-border">
          <Avatar name="Sarah Chen" size="sm" status="online" />
          <div className="hidden md:block">
            <p className="text-sm font-medium leading-tight">Sarah Chen</p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </div>
      </div>
    </header>
  );
}
