"use client";

import * as React from "react";
import { Download, TrendingUp, Users, CreditCard, Repeat } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ChartCard, AreaTrend, DonutChart } from "@/components/charts";
import { useMockQuery } from "@/hooks/use-mock-query";
import { systemService } from "@/services/system.service";
import { formatCompact, formatCurrency, formatNumber } from "@/lib/utils";

export default function RevenuePage() {
  const { data, loading } = useMockQuery(() => systemService.revenue(), []);

  const totalMrr = data?.plans.reduce((s, p) => s + p.mrr, 0) ?? 0;
  const subscribers = data?.plans.reduce((s, p) => s + p.subscribers, 0) ?? 0;

  const cards = [
    { label: "Monthly recurring", value: formatCurrency(totalMrr), icon: Repeat, sub: "+9.8% vs last month" },
    { label: "Annual run rate", value: formatCurrency(totalMrr * 12), icon: TrendingUp, sub: "Projected" },
    { label: "Active subscribers", value: formatNumber(subscribers), icon: Users, sub: "Across all plans" },
    { label: "Avg. revenue / account", value: formatCurrency(subscribers ? totalMrr / subscribers : 0), icon: CreditCard, sub: "ARPA" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Revenue" description="Subscriptions, plans, and payment analytics.">
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)
          : cards.map((c) => (
              <Card key={c.label}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{c.label}</p>
                    <c.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <p className="mt-2 text-2xl font-semibold tracking-tight">{c.value}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{c.sub}</p>
                </CardContent>
              </Card>
            ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Monthly revenue">
            {data ? (
              <AreaTrend data={data.series} keys={[{ key: "revenue", name: "Revenue" }]} />
            ) : (
              <Skeleton className="h-full w-full" />
            )}
          </ChartCard>
        </div>
        <ChartCard title="Revenue by plan">
          {data ? (
            <DonutChart data={data.plans} dataKey="mrr" nameKey="name" />
          ) : (
            <Skeleton className="h-full w-full" />
          )}
        </ChartCard>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="grid grid-cols-4 gap-4 border-b px-6 py-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <span>Plan</span>
            <span>Subscribers</span>
            <span>MRR</span>
            <span className="text-right">Share</span>
          </div>
          {loading ? (
            <div className="p-6"><Skeleton className="h-24 w-full" /></div>
          ) : (
            data?.plans.map((p) => (
              <div key={p.name} className="grid grid-cols-4 items-center gap-4 px-6 py-4 text-sm">
                <span className="font-medium">{p.name}</span>
                <span>{formatNumber(p.subscribers)}</span>
                <span>{formatCurrency(p.mrr)}</span>
                <div className="flex items-center justify-end gap-2">
                  <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${p.share}%` }} />
                  </div>
                  <span className="w-8 text-right text-muted-foreground">{p.share}%</span>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
