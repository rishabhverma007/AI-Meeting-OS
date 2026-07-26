"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, GlassCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Download,
  FileText,
  File,
  FileSpreadsheet,
  Link,
  NotepadText,
  ExternalLink,
  Check,
  FileDown,
} from "lucide-react";

const exportFormats = [
  { name: "Markdown", icon: FileText, description: "Clean, formatted markdown", color: "text-blue-400 bg-blue-500/10" },
  { name: "PDF", icon: File, description: "Professional PDF document", color: "text-red-400 bg-red-500/10" },
  { name: "DOCX", icon: FileText, description: "Microsoft Word format", color: "text-blue-400 bg-blue-500/10" },
  { name: "Notion", icon: NotepadText, description: "Sync to Notion workspace", color: "text-white bg-black" },
  { name: "Google Docs", icon: FileSpreadsheet, description: "Export to Google Docs", color: "text-emerald-400 bg-emerald-500/10" },
];

const integrations = [
  { name: "Google Calendar", connected: true, icon: "calendar" },
  { name: "Google Drive", connected: true, icon: "drive" },
  { name: "Slack", connected: false, icon: "slack" },
  { name: "Notion", connected: true, icon: "notion" },
  { name: "GitHub", connected: false, icon: "github" },
  { name: "Jira", connected: false, icon: "jira" },
  { name: "Linear", connected: false, icon: "linear" },
  { name: "Microsoft Teams", connected: false, icon: "teams" },
];

export default function ExportsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Exports & Integrations</h1>
        <p className="text-muted-foreground">Export meetings and connect your tools</p>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Export Formats</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
          {exportFormats.map((format) => {
            const Icon = format.icon;
            return (
              <Card key={format.name} hover>
                <div className="text-center">
                  <div className={`h-12 w-12 rounded-xl ${format.color} flex items-center justify-center mx-auto mb-3`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{format.name}</h3>
                  <p className="text-xs text-muted-foreground mb-3">{format.description}</p>
                  <Button size="sm" variant="outline" leftIcon={<Download className="h-3.5 w-3.5" />} className="w-full">
                    Export
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Integrations</h2>
        <GlassCard className="p-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {integrations.map((integration) => (
              <div
                key={integration.name}
                className="flex items-center justify-between p-4 rounded-xl bg-glass border border-glass-border"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                    <Link className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{integration.name}</p>
                    {integration.connected ? (
                      <span className="text-xs text-emerald-400 flex items-center gap-1">
                        <Check className="h-3 w-3" /> Connected
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">Not connected</span>
                    )}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={integration.connected ? "ghost" : "outline"}
                >
                  {integration.connected ? "Configure" : "Connect"}
                </Button>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}
