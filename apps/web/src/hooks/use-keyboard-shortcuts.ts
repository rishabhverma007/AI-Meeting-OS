"use client";

import { useEffect } from "react";
import { useUIStore } from "@/stores/ui-store";

interface Shortcut {
  key: string;
  ctrl?: boolean;
  meta?: boolean;
  shift?: boolean;
  handler: () => void;
}

export function useKeyboardShortcuts() {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const setCommandPaletteOpen = useUIStore((s) => s.setCommandPaletteOpen);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  const toggleAssistantPanel = useUIStore((s) => s.setAssistantPanelOpen);

  useEffect(() => {
    const shortcuts: Shortcut[] = [
      { key: "b", ctrl: true, handler: toggleSidebar },
      { key: "k", meta: true, handler: () => setCommandPaletteOpen(true) },
      { key: "k", ctrl: true, handler: () => setCommandPaletteOpen(true) },
      { key: "j", meta: true, handler: toggleTheme },
    ];

    const handleKeyDown = (e: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const ctrlOrMeta = shortcut.ctrl || shortcut.meta;
        const isCtrl = e.ctrlKey || e.metaKey;

        if (
          e.key.toLowerCase() === shortcut.key.toLowerCase() &&
          (!ctrlOrMeta || isCtrl) &&
          (shortcut.shift ? e.shiftKey : true)
        ) {
          e.preventDefault();
          shortcut.handler();
          return;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar, setCommandPaletteOpen, toggleTheme, toggleAssistantPanel]);
}
