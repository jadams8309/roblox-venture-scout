"use client";

import { MvpPlan, DayPlan } from "@/types/audit";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cpu, Layout, Palette, Code, TestTube } from "lucide-react";

interface MvpSectionProps {
  data: MvpPlan;
}

const CATEGORIES = [
  { key: "systems", label: "Systems", icon: Cpu, color: "#3b82f6" },
  { key: "ui", label: "UI", icon: Layout, color: "#a78bfa" },
  { key: "assets", label: "Assets", icon: Palette, color: "#f472b6" },
  { key: "scripts", label: "Scripts", icon: Code, color: "#22c55e" },
  { key: "testing", label: "Testing", icon: TestTube, color: "#f59e0b" },
] as const;

function DayTab({ day }: { day: DayPlan }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-3">
      {CATEGORIES.map((cat) => {
        const items = day[cat.key];
        if (!items || items.length === 0) return null;
        const Icon = cat.icon;
        return (
          <div key={cat.key} className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide" style={{ color: cat.color }}>
              <Icon className="w-3.5 h-3.5" />
              {cat.label}
            </div>
            <ul className="space-y-1">
              {items.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="shrink-0 w-1 h-1 rounded-full mt-1.5" style={{ background: cat.color, opacity: 0.6 }} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export function MvpSection({ data }: MvpSectionProps) {
  return (
    <div className="space-y-3">
      <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20 text-xs text-blue-400/80">
        🚀 This is a 72-hour solo developer MVP plan. Build in this exact order to validate the core loop fast.
      </div>
      <Tabs defaultValue="day1">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger value="day1">Day 1</TabsTrigger>
          <TabsTrigger value="day2">Day 2</TabsTrigger>
          <TabsTrigger value="day3">Day 3</TabsTrigger>
        </TabsList>
        <TabsContent value="day1"><DayTab day={data.day1} /></TabsContent>
        <TabsContent value="day2"><DayTab day={data.day2} /></TabsContent>
        <TabsContent value="day3"><DayTab day={data.day3} /></TabsContent>
      </Tabs>
    </div>
  );
}
