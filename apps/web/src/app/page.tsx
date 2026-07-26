"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/Card";
import {
  Mic,
  Brain,
  FileText,
  Sparkles,
  ArrowRight,
  Bot,
  Search,
  BarChart3,
  Shield,
  Zap,
  Globe,
  CheckCircle2,
  Star,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: {
    transition: { staggerChildren: 0.1 },
  },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-[96px]" />

        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="relative mx-auto max-w-5xl text-center"
        >
          <motion.div variants={fadeUp} className="mb-6">
            <Badge variant="primary" size="lg" className="mb-4">
              <Sparkles className="h-3.5 w-3.5 mr-1.5" />
              AI-Powered Meeting Intelligence
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl lg:text-7xl font-bold tracking-tight mb-6"
          >
            Your Meeting{" "}
            <span className="gradient-text">Superpower</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            MeetingMind AI transforms your meetings with real-time transcription,
            intelligent summaries, and AI-powered insights. Never miss a detail again.
          </motion.p>

          <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/dashboard">
              <Button size="lg" variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Get Started Free
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              No credit card
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              Free tier available
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              OpenAI / Claude / Gemini
            </span>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Everything you need for <span className="gradient-text">productive meetings</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              AI-powered tools that work together to make your meetings more efficient and actionable.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard hover className="p-6 h-full">
                  <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="glass-card p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <GlassCard className="p-12">
            <h2 className="text-3xl font-bold mb-4">Ready to transform your meetings?</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Join thousands of teams using MeetingMind AI to capture, understand, and act on every meeting.
            </p>
            <Link href="/dashboard">
              <Button size="lg" variant="primary" rightIcon={<ChevronRight className="h-4 w-4" />}>
                Start Free — No Signup Required
              </Button>
            </Link>
          </GlassCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-border">
        <div className="mx-auto max-w-6xl flex items-center justify-between text-sm text-muted-foreground">
          <span>MeetingMind AI © 2026</span>
          <div className="flex items-center gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Docs</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    title: "Live Transcription",
    description: "Real-time transcription with speaker diarization, VAD, and multi-language support using Faster Whisper.",
    icon: <Mic className="h-6 w-6 text-primary" />,
  },
  {
    title: "AI Summaries",
    description: "Automatic meeting summaries with executive overviews, key points, decisions, and action items.",
    icon: <FileText className="h-6 w-6 text-primary" />,
  },
  {
    title: "Smart Agents",
    description: "Nine specialized AI agents for meetings, research, coding, email, presentations, and more.",
    icon: <Bot className="h-6 w-6 text-primary" />,
  },
  {
    title: "Knowledge Base",
    description: "Upload documents, PDFs, and presentations. RAG-powered search across your entire knowledge base.",
    icon: <Search className="h-6 w-6 text-primary" />,
  },
  {
    title: "Multi-LLM Support",
    description: "Smart AI routing across OpenAI, Claude, Gemini, Groq, and local Ollama models.",
    icon: <Brain className="h-6 w-6 text-primary" />,
  },
  {
    title: "Analytics & Insights",
    description: "Deep meeting analytics with speaking time, sentiment, keywords, and productivity scoring.",
    icon: <BarChart3 className="h-6 w-6 text-primary" />,
  },
  {
    title: "Enterprise Security",
    description: "JWT auth, encryption, RBAC, audit logs, and secure API key management.",
    icon: <Shield className="h-6 w-6 text-primary" />,
  },
  {
    title: "Fast & Reliable",
    description: "Powered by Groq for ultra-low latency, with WebSocket streaming and background workers via Celery.",
    icon: <Zap className="h-6 w-6 text-primary" />,
  },
  {
    title: "Any Platform",
    description: "Works with Zoom, Google Meet, Teams, Slack. Desktop app via Electron. Export to any format.",
    icon: <Globe className="h-6 w-6 text-primary" />,
  },
];

const stats = [
  { value: "99.9%", label: "Transcription Accuracy" },
  { value: "< 300ms", label: "Real-time Latency" },
  { value: "9", label: "AI Agents" },
  { value: "10+", label: "Integrations" },
];
