"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { ChartCard, AreaTrend, BarTrend, LineTrend } from "@/components/charts";
import { useMockQuery } from "@/hooks/use-mock-query";
import { dashboardService } from "@/services/dashboard.service";
import { businesses, employees } from "@/services/mock-data";

export default function ReportsPage() {
  const [range, setRange] = React.useState("12m");
  const { data, loading } = useMockQuery(() => dashboardService.getCharts(), []);

  const topBusinesses = [...businesses].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const topEmployees = [...employees].sort((a, b) => b.completedJobs - a.completedJobs).slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader title="Reports & Analytics" description="Interactive breakdowns across the platform.">
        <Select
          className="w-36"
          value={range}
          onValueChange={setRange}
          options={[
            { label: "Last 3 months", value: "3m" },
            { label: "Last 6 months", value: "6m" },
            { label: "Last 12 months", value: "12m" },
          ]}
        />
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
      </PageHeader>

      <Tabs defaultValue="business">
        <TabsList className="flex-wrap">
          <TabsTrigger value="business">Business Growth</TabsTrigger>
          <TabsTrigger value="employees">Employee Growth</TabsTrigger>
          <TabsTrigger value="complaints">Complaint Trends</TabsTrigger>
          <TabsTrigger value="jobs">Job Completion</TabsTrigger>
          <TabsTrigger value="leaders">Leaderboards</TabsTrigger>
        </TabsList>

        <TabsContent value="business">
          <ChartCard title="New businesses over time" height={320}>
            {data ? <AreaTrend data={data.registrations} keys={[{ key: "businesses", name: "Businesses" }]} /> : <Skeleton className="h-full w-full" />}
          </ChartCard>
        </TabsContent>

        <TabsContent value="employees">
          <ChartCard title="Employee growth" height={320}>
            {data ? <AreaTrend data={data.registrations} keys={[{ key: "employees", name: "Employees" }]} /> : <Skeleton className="h-full w-full" />}
          </ChartCard>
        </TabsContent>

        <TabsContent value="complaints">
          <ChartCard title="Complaints: open vs resolved" height={320}>
            {data ? <LineTrend data={data.complaints} keys={[{ key: "open", name: "Open" }, { key: "resolved", name: "Resolved" }]} /> : <Skeleton className="h-full w-full" />}
          </ChartCard>
        </TabsContent>

        <TabsContent value="jobs">
          <ChartCard title="Job posts vs completion" height={320}>
            {data ? <BarTrend data={data.jobs} keys={[{ key: "posted", name: "Posted" }, { key: "completed", name: "Completed" }]} /> : <Skeleton className="h-full w-full" />}
          </ChartCard>
        </TabsContent>

        <TabsContent value="leaders">
          <div className="grid gap-4 lg:grid-cols-2">
            <Leaderboard
              title="Top businesses by rating"
              rows={topBusinesses.map((b) => ({ name: b.name, meta: b.city, value: `★ ${b.rating}` }))}
            />
            <Leaderboard
              title="Top employees by completed jobs"
              rows={topEmployees.map((e) => ({ name: e.name, meta: e.business, value: `${e.completedJobs} jobs` }))}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Leaderboard({
  title,
  rows,
}: {
  title: string;
  rows: { name: string; meta: string; value: string }[];
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="mb-4 text-sm font-semibold">{title}</p>
        <div className="space-y-3">
          {rows.map((r, i) => (
            <div key={r.name} className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{r.name}</p>
                <p className="truncate text-xs text-muted-foreground">{r.meta}</p>
              </div>
              <span className="text-sm font-medium">{r.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
