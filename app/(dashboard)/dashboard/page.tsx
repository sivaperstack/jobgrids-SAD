"use client";

import * as React from "react";
import { Download, RefreshCw } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ChartCard,
  AreaTrend,
  LineTrend,
  BarTrend,
  DonutChart,
} from "@/components/charts";
import { RecentActivity } from "@/features/dashboard/recent-activity";
import { useMockQuery } from "@/hooks/use-mock-query";
import { dashboardService } from "@/services/dashboard.service";
import { planDistribution } from "@/services/mock-data";

export default function DashboardPage() {
  const kpis = useMockQuery(() => dashboardService.getKpis(), []);
  const charts = useMockQuery(() => dashboardService.getCharts(), []);
  const recent = useMockQuery(() => dashboardService.getRecent(), []);

  const refetchAll = () => {
    kpis.refetch();
    charts.refetch();
    recent.refetch();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Platform health at a glance — updated in real time."
      >
        <Button variant="outline" size="sm" className="gap-2" onClick={refetchAll}>
          <RefreshCw className="h-4 w-4" /> Refresh
        </Button>
        <Button size="sm" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
      </PageHeader>

      {/* KPI grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {kpis.loading
          ? Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-[168px] rounded-xl" />
            ))
          : kpis.data?.map((kpi, i) => <StatCard key={kpi.id} kpi={kpi} index={i} />)}
      </div>

      {/* Primary charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Business & employee registrations">
          {charts.data ? (
            <AreaTrend
              data={charts.data.registrations}
              keys={[
                { key: "businesses", name: "Businesses" },
                { key: "employees", name: "Employees" },
              ]}
            />
          ) : (
            <ChartSkeleton />
          )}
        </ChartCard>

        <ChartCard title="Revenue (MRR)">
          {charts.data ? (
            <AreaTrend data={charts.data.revenue} keys={[{ key: "revenue", name: "Revenue" }]} />
          ) : (
            <ChartSkeleton />
          )}
        </ChartCard>

        <ChartCard title="Job posts vs completions">
          {charts.data ? (
            <BarTrend
              data={charts.data.jobs}
              keys={[
                { key: "posted", name: "Posted" },
                { key: "completed", name: "Completed" },
              ]}
            />
          ) : (
            <ChartSkeleton />
          )}
        </ChartCard>

        <ChartCard title="Complaint trends">
          {charts.data ? (
            <LineTrend
              data={charts.data.complaints}
              keys={[
                { key: "open", name: "Open" },
                { key: "resolved", name: "Resolved" },
              ]}
            />
          ) : (
            <ChartSkeleton />
          )}
        </ChartCard>
      </div>

      {/* Secondary charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Applications received" height={220}>
          {charts.data ? (
            <BarTrend
              data={charts.data.applications}
              keys={[{ key: "applications", name: "Applications" }]}
            />
          ) : (
            <ChartSkeleton />
          )}
        </ChartCard>

        <ChartCard title="Average rating" height={220}>
          {charts.data ? (
            <LineTrend data={charts.data.ratings} keys={[{ key: "rating", name: "Rating" }]} />
          ) : (
            <ChartSkeleton />
          )}
        </ChartCard>

        <ChartCard title="Revenue by plan" height={220}>
          <DonutChart data={planDistribution} dataKey="mrr" nameKey="name" />
        </ChartCard>
      </div>

      {/* Recent activity */}
      <RecentActivity data={recent.data ?? undefined} loading={recent.loading} />
    </div>
  );
}

function ChartSkeleton() {
  return <Skeleton className="h-full w-full rounded-lg" />;
}
