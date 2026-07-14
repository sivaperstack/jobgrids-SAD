"use client";

import * as React from "react";
import * as Icons from "lucide-react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";
import { cn, formatCurrency, formatCompact, formatNumber } from "@/lib/utils";
import type { Kpi } from "@/types";

function renderValue(kpi: Kpi) {
  if (kpi.format === "currency") return formatCurrency(kpi.value);
  if (kpi.format === "compact") return formatCompact(kpi.value);
  return formatNumber(kpi.value);
}

export function StatCard({ kpi, index = 0 }: { kpi: Kpi; index?: number }) {
  const Icon = (Icons[kpi.icon as keyof typeof Icons] ??
    Icons.Activity) as React.ElementType;
  const up = kpi.trend.direction === "up";
  const data = kpi.sparkline.map((v, i) => ({ i, v }));
  const gradientId = `spark-${kpi.id}`;

  return (
    <Card
      className="animate-fade-in p-5"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-[18px] w-[18px]" />
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium",
            up ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
          )}
        >
          {up ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {kpi.trend.value}%
        </span>
      </div>

      <div className="mt-4">
        <p className="text-sm text-muted-foreground">{kpi.label}</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight">{renderValue(kpi)}</p>
      </div>

      <div className="mt-3 h-10">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={up ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor={up ? "hsl(var(--success))" : "hsl(var(--destructive))"}
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="v"
              stroke={up ? "hsl(var(--success))" : "hsl(var(--destructive))"}
              strokeWidth={1.6}
              fill={`url(#${gradientId})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
