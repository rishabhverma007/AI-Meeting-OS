"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  BarChart3,
  TrendingUp,
  Clock,
  MessageSquare,
  Users,
  Brain,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";

const weeklyData = [
  { week: "W1", meetings: 8, duration: 320, items: 15 },
  { week: "W2", meetings: 12, duration: 480, items: 22 },
  { week: "W3", meetings: 6, duration: 240, items: 10 },
  { week: "W4", meetings: 10, duration: 400, items: 18 },
];

const sentimentData = [
  { name: "Positive", value: 65, color: "#34d399" },
  { name: "Neutral", value: 25, color: "#94a3b8" },
  { name: "Negative", value: 10, color: "#f87171" },
];

const productivityData = [
  { date: "Mon", score: 78 },
  { date: "Tue", score: 85 },
  { date: "Wed", score: 72 },
  { date: "Thu", score: 90 },
  { date: "Fri", score: 82 },
];

export default function AnalyticsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground">Deep insights into your meeting habits and productivity</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Avg Meeting Duration", value: "38 min", change: "+5%", icon: Clock, color: "bg-emerald-500/10 text-emerald-400" },
          { label: "Avg Participants", value: "6.2", change: "+0.8", icon: Users, color: "bg-blue-500/10 text-blue-400" },
          { label: "Productivity Score", value: "82%", change: "+7%", icon: Brain, color: "bg-purple-500/10 text-purple-400" },
          { label: "Sentiment Score", value: "7.8/10", change: "+0.3", icon: MessageSquare, color: "bg-rose-500/10 text-rose-400" },
        ].map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center justify-between mb-3">
              <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className="text-xs text-emerald-400">{stat.change}</span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-xs text-muted-foreground">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold mb-6">Weekly Trends</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="week" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px" }} />
                <Bar dataKey="meetings" fill="#818cf8" radius={[4, 4, 0, 0]} />
                <Bar dataKey="duration" fill="#34d399" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h3 className="font-semibold mb-6">Sentiment Distribution</h3>
          <div className="h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value">
                  {sentimentData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6">
            {sentimentData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full" style={{ background: item.color }} />
                <span className="text-xs text-muted-foreground">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="font-semibold mb-6">Productivity Score Trend</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={productivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" domain={[0, 100]} />
              <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px" }} />
              <Line type="monotone" dataKey="score" stroke="#818cf8" strokeWidth={3} dot={{ fill: "#818cf8", strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </motion.div>
  );
}
