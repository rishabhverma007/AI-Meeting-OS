"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, GlassCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import {
  Settings,
  Palette,
  Globe,
  Brain,
  Key,
  Mic,
  Camera,
  Bell,
  Shield,
  User,
  ChevronRight,
  ToggleLeft,
  Monitor,
} from "lucide-react";

const settingsSections = [
  {
    title: "Appearance",
    icon: Palette,
    items: [
      { label: "Theme", value: "Dark Mode", type: "toggle" },
      { label: "Glassmorphism", value: "Enabled", type: "toggle" },
      { label: "Reduce Animations", value: "Disabled", type: "toggle" },
    ],
  },
  {
    title: "AI & Models",
    icon: Brain,
    items: [
      { label: "Primary LLM", value: "GPT-4o", type: "select" },
      { label: "Fallback Model", value: "Claude 3.5 Sonnet", type: "select" },
      { label: "Local Model", value: "Ollama (llama3)", type: "select" },
      { label: "Temperature", value: "0.7", type: "slider" },
    ],
  },
  {
    title: "Speech & Audio",
    icon: Mic,
    items: [
      { label: "Microphone", value: "Built-in Mic", type: "select" },
      { label: "Speaker Diarization", value: "Enabled", type: "toggle" },
      { label: "Noise Suppression", value: "Enabled", type: "toggle" },
      { label: "Auto-transcribe", value: "On", type: "toggle" },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    items: [
      { label: "Meeting Reminders", value: "Enabled", type: "toggle" },
      { label: "Action Item Alerts", value: "Enabled", type: "toggle" },
      { label: "Weekly Digest", value: "Disabled", type: "toggle" },
      { label: "Desktop Notifications", value: "Enabled", type: "toggle" },
    ],
  },
  {
    title: "Privacy & Security",
    icon: Shield,
    items: [
      { label: "Privacy Mode", value: "Disabled", type: "toggle" },
      { label: "Local Processing", value: "Enabled", type: "toggle" },
      { label: "Encryption", value: "AES-256", type: "select" },
      { label: "Audit Log", value: "Active", type: "select" },
    ],
  },
];

export default function SettingsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">Configure your MeetingMind experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar navigation */}
        <div className="space-y-1">
          {["Appearance", "AI & Models", "Speech & Audio", "Notifications", "Privacy & Security", "API Keys", "Account"].map((section) => (
            <button
              key={section}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left transition-colors hover:bg-accent text-muted-foreground hover:text-foreground"
            >
              <ChevronRight className="h-3.5 w-3.5" />
              {section}
            </button>
          ))}
        </div>

        {/* Settings content */}
        <div className="lg:col-span-3 space-y-6">
          {settingsSections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.title}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{section.title}</h3>
                    <p className="text-xs text-muted-foreground">Manage {section.title.toLowerCase()} settings</p>
                  </div>
                </div>
                <div className="space-y-1">
                  {section.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-3 px-3 rounded-xl hover:bg-accent transition-colors"
                    >
                      <span className="text-sm">{item.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground">{item.value}</span>
                        {item.type === "toggle" ? (
                          <div className="h-6 w-11 rounded-full bg-primary/30 relative cursor-pointer">
                            <div className="h-5 w-5 rounded-full bg-primary absolute top-0.5 right-0.5 shadow-sm" />
                          </div>
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}

          {/* Save button */}
          <div className="flex justify-end">
            <Button variant="primary" size="lg">Save Settings</Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
