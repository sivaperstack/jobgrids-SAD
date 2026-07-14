"use client";

import * as React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SeriesPoint } from "@/types";

const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

const axisProps = {
  stroke: "hsl(var(--muted-foreground))",
  fontSize: 12,
  tickLine: false,
  axisLine: false,
} as const;

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border bg-popover px-3 py-2 text-xs shadow-md">
      <p className="mb-1 font-medium text-popover-foreground">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-muted-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="capitalize">{p.name}</span>
          <span className="ml-auto font-medium text-foreground">
            {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

interface ChartCardProps {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  height?: number;
}

export function ChartCard({ title, action, children, height = 260 }: ChartCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        {action}
      </CardHeader>
      <CardContent>
        <div style={{ height }}>
          <ResponsiveContainer width="100%" height="100%">
            {children as React.ReactElement}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function AreaTrend({
  data,
  keys,
}: {
  data: SeriesPoint[];
  keys: { key: string; name: string }[];
}) {
  return (
    <AreaChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
      <defs>
        {keys.map((k, i) => (
          <linearGradient key={k.key} id={`area-${k.key}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={CHART_COLORS[i]} stopOpacity={0.28} />
            <stop offset="100%" stopColor={CHART_COLORS[i]} stopOpacity={0} />
          </linearGradient>
        ))}
      </defs>
      <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
      <XAxis dataKey="label" {...axisProps} />
      <YAxis {...axisProps} width={40} />
      <Tooltip content={<ChartTooltip />} />
      {keys.map((k, i) => (
        <Area
          key={k.key}
          type="monotone"
          dataKey={k.key}
          name={k.name}
          stroke={CHART_COLORS[i]}
          strokeWidth={2}
          fill={`url(#area-${k.key})`}
        />
      ))}
    </AreaChart>
  );
}

export function LineTrend({
  data,
  keys,
}: {
  data: SeriesPoint[];
  keys: { key: string; name: string }[];
}) {
  return (
    <LineChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
      <XAxis dataKey="label" {...axisProps} />
      <YAxis {...axisProps} width={40} />
      <Tooltip content={<ChartTooltip />} />
      {keys.map((k, i) => (
        <Line
          key={k.key}
          type="monotone"
          dataKey={k.key}
          name={k.name}
          stroke={CHART_COLORS[i]}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      ))}
    </LineChart>
  );
}

export function BarTrend({
  data,
  keys,
}: {
  data: SeriesPoint[];
  keys: { key: string; name: string }[];
}) {
  return (
    <BarChart data={data} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
      <CartesianGrid vertical={false} stroke="hsl(var(--border))" strokeDasharray="3 3" />
      <XAxis dataKey="label" {...axisProps} />
      <YAxis {...axisProps} width={40} />
      <Tooltip content={<ChartTooltip />} cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }} />
      {keys.map((k, i) => (
        <Bar
          key={k.key}
          dataKey={k.key}
          name={k.name}
          fill={CHART_COLORS[i]}
          radius={[4, 4, 0, 0]}
          maxBarSize={40}
        />
      ))}
    </BarChart>
  );
}

export function DonutChart<T extends Record<string, any>>({
  data,
  dataKey,
  nameKey,
}: {
  // Accepts any typed record array (e.g. RevenuePlan[]); recharts reads by key.
  data: T[];
  dataKey: keyof T & string;
  nameKey: keyof T & string;
}) {
  return (
    <PieChart>
      <Pie
        data={data}
        dataKey={dataKey}
        nameKey={nameKey}
        innerRadius={58}
        outerRadius={88}
        paddingAngle={2}
        strokeWidth={0}
      >
        {data.map((_, i) => (
          <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
        ))}
      </Pie>
      <Tooltip content={<ChartTooltip />} />
      <Legend
        verticalAlign="bottom"
        height={24}
        iconType="circle"
        formatter={(v) => <span className="text-xs text-muted-foreground">{v}</span>}
      />
    </PieChart>
  );
}
