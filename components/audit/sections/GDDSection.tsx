"use client";

import { GameDesignDocument } from "@/types/audit";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface GDDSectionProps {
  data: GameDesignDocument;
}

function TextBlock({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="space-y-1">
      <h4 className="text-xs font-semibold text-foreground uppercase tracking-wide">{label}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{value}</p>
    </div>
  );
}

function ListBlock({ label, items, color }: { label: string; items: string[]; color: string }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="space-y-1.5">
      <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color }}>{label}</h4>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
            <span className="shrink-0 w-1 h-1 rounded-full mt-1.5" style={{ background: color, opacity: 0.6 }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GDDSection({ data }: GDDSectionProps) {
  return (
    <Tabs defaultValue="overview">
      <TabsList className="flex-wrap h-auto gap-1 bg-transparent p-0 mb-4">
        {["overview", "gameplay", "economy", "content", "future"].map((tab) => (
          <TabsTrigger
            key={tab}
            value={tab}
            className="capitalize text-xs px-3 py-1.5 rounded-lg data-[state=active]:bg-secondary data-[state=active]:text-foreground"
          >
            {tab}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="overview" className="space-y-4">
        <TextBlock label="Overview" value={data.overview} />
        <TextBlock label="Maps & World" value={data.maps} />
        <TextBlock label="NPCs" value={data.npcs} />
      </TabsContent>

      <TabsContent value="gameplay" className="space-y-4">
        <TextBlock label="Gameplay" value={data.gameplay} />
        <TextBlock label="Progression System" value={data.progression} />
        <TextBlock label="Prestige System" value={data.prestige} />
      </TabsContent>

      <TabsContent value="economy" className="space-y-4">
        <TextBlock label="Economy" value={data.economy} />
        <TextBlock label="Currency" value={data.currency} />
        <TextBlock label="Trading" value={data.trading} />
      </TabsContent>

      <TabsContent value="content" className="space-y-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ListBlock label="Achievements" items={data.achievements} color="#f59e0b" />
        <ListBlock label="Events" items={data.events} color="#a78bfa" />
        <ListBlock label="Quests" items={data.quests} color="#3b82f6" />
        <ListBlock label="Bosses" items={data.bosses} color="#ef4444" />
      </TabsContent>

      <TabsContent value="future">
        <ListBlock label="Future Updates Roadmap" items={data.futureUpdates} color="#22c55e" />
      </TabsContent>
    </Tabs>
  );
}
