"use client";

import { MonetizationPlanner } from "@/types/audit";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, ShoppingBag, Star } from "lucide-react";

interface MonetizationPlannerSectionProps {
  data: MonetizationPlanner;
}

function ItemRow({ name, price, description, frequency, color }: {
  name: string;
  price: number;
  description: string;
  frequency: string;
  color: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3 p-3 rounded-lg border border-border bg-secondary/20 hover:bg-secondary/40 transition-colors">
      <div className="space-y-0.5 min-w-0 flex-1">
        <div className="text-xs font-semibold text-foreground">{name}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
        <div className="text-[10px] text-muted-foreground/60 italic">{frequency}</div>
      </div>
      <div className="shrink-0 text-right">
        <div className="text-sm font-bold" style={{ color }}>
          {price.toLocaleString()}
        </div>
        <div className="text-[10px] text-muted-foreground">Robux</div>
      </div>
    </div>
  );
}

export function MonetizationPlannerSection({ data }: MonetizationPlannerSectionProps) {
  const gpTotal = data.gamepasses.reduce((s, g) => s + g.price, 0);
  const dpTotal = data.devProducts.reduce((s, d) => s + d.price, 0);

  return (
    <div className="space-y-4">
      {/* Summary Row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-secondary/30 p-3 text-center">
          <div className="text-lg font-black text-green-400">{data.gamepasses.length}</div>
          <div className="text-xs text-muted-foreground">Gamepasses</div>
        </div>
        <div className="rounded-xl border border-border bg-secondary/30 p-3 text-center">
          <div className="text-lg font-black text-blue-400">{data.devProducts.length}</div>
          <div className="text-xs text-muted-foreground">Dev Products</div>
        </div>
        <div className="rounded-xl border border-border bg-secondary/30 p-3 text-center">
          <div className="text-lg font-black text-purple-400">{data.premiumBenefits.length}</div>
          <div className="text-xs text-muted-foreground">Premium Perks</div>
        </div>
      </div>

      <Tabs defaultValue="gamepasses">
        <TabsList>
          <TabsTrigger value="gamepasses" className="text-xs">
            <DollarSign className="w-3 h-3 mr-1" />
            Gamepasses ({gpTotal.toLocaleString()}R$)
          </TabsTrigger>
          <TabsTrigger value="devproducts" className="text-xs">
            <ShoppingBag className="w-3 h-3 mr-1" />
            Dev Products
          </TabsTrigger>
          <TabsTrigger value="premium" className="text-xs">
            <Star className="w-3 h-3 mr-1" />
            Premium
          </TabsTrigger>
        </TabsList>

        <TabsContent value="gamepasses" className="space-y-2 pt-2">
          {data.gamepasses.map((gp, i) => (
            <ItemRow key={i} {...gp} color="#22c55e" />
          ))}
        </TabsContent>

        <TabsContent value="devproducts" className="space-y-2 pt-2">
          {data.devProducts.map((dp, i) => (
            <ItemRow key={i} {...dp} color="#3b82f6" />
          ))}
        </TabsContent>

        <TabsContent value="premium" className="pt-2">
          <ul className="space-y-2">
            {data.premiumBenefits.map((benefit, i) => (
              <li key={i} className="flex items-center gap-2 p-2 rounded-lg border border-border bg-secondary/20 text-xs text-muted-foreground">
                <Star className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                {benefit}
              </li>
            ))}
          </ul>
        </TabsContent>
      </Tabs>
    </div>
  );
}
