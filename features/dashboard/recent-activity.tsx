"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DataTable } from "@/components/shared/data-table";
import { StatusBadge } from "@/components/shared/status-badge";
import { SectionHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import type {
  Business,
  Employee,
  Complaint,
  Job,
} from "@/types";

const businessCols: ColumnDef<Business>[] = [
  {
    accessorKey: "name",
    header: "Company",
    cell: ({ row }) => (
      <Link href={`/businesses/${row.original.id}`} className="font-medium hover:underline">
        {row.original.name}
      </Link>
    ),
  },
  { accessorKey: "owner", header: "Owner" },
  {
    accessorKey: "approval",
    header: "Status",
    cell: ({ row }) => <StatusBadge value={row.original.approval} />,
  },
  {
    accessorKey: "registeredAt",
    header: "Registered",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.registeredAt)}</span>
    ),
  },
];

const employeeCols: ColumnDef<Employee>[] = [
  {
    accessorKey: "name",
    header: "Employee",
    cell: ({ row }) => (
      <Link href={`/employees/${row.original.id}`} className="font-medium hover:underline">
        {row.original.name}
      </Link>
    ),
  },
  { accessorKey: "business", header: "Business" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge value={row.original.status} />,
  },
  {
    accessorKey: "rating",
    header: "Rating",
    cell: ({ row }) => <span>★ {row.original.rating}</span>,
  },
];

const complaintCols: ColumnDef<Complaint>[] = [
  { accessorKey: "reference", header: "Ref" },
  { accessorKey: "subject", header: "Subject" },
  {
    accessorKey: "priority",
    header: "Priority",
    cell: ({ row }) => <StatusBadge value={row.original.priority} />,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge value={row.original.status} />,
  },
];

const jobCols: ColumnDef<Job>[] = [
  { accessorKey: "title", header: "Title" },
  { accessorKey: "business", header: "Business" },
  { accessorKey: "applicants", header: "Applicants" },
  {
    accessorKey: "budget",
    header: "Budget",
    cell: ({ row }) => formatCurrency(row.original.budget),
  },
];

interface RecentData {
  businesses: Business[];
  employees: Employee[];
  pendingApprovals: Business[];
  complaints: Complaint[];
  jobs: Job[];
}

export function RecentActivity({
  data,
  loading,
}: {
  data?: RecentData;
  loading: boolean;
}) {
  return (
    <Card className="p-5">
      <Tabs defaultValue="businesses">
        <SectionHeader
          title="Recent activity"
          action={
            <TabsList>
              <TabsTrigger value="businesses">Businesses</TabsTrigger>
              <TabsTrigger value="approvals">Approvals</TabsTrigger>
              <TabsTrigger value="employees">Employees</TabsTrigger>
              <TabsTrigger value="complaints">Complaints</TabsTrigger>
              <TabsTrigger value="jobs">Jobs</TabsTrigger>
            </TabsList>
          }
        />
        <TabsContent value="businesses">
          <DataTable columns={businessCols} data={data?.businesses ?? []} loading={loading} />
          <TableFooterLink href="/businesses" label="View all businesses" />
        </TabsContent>
        <TabsContent value="approvals">
          <DataTable
            columns={businessCols}
            data={data?.pendingApprovals ?? []}
            loading={loading}
            emptyTitle="No pending approvals"
          />
          <TableFooterLink href="/business-approvals" label="Go to approvals" />
        </TabsContent>
        <TabsContent value="employees">
          <DataTable columns={employeeCols} data={data?.employees ?? []} loading={loading} />
          <TableFooterLink href="/employees" label="View all employees" />
        </TabsContent>
        <TabsContent value="complaints">
          <DataTable columns={complaintCols} data={data?.complaints ?? []} loading={loading} />
          <TableFooterLink href="/complaints" label="View all complaints" />
        </TabsContent>
        <TabsContent value="jobs">
          <DataTable columns={jobCols} data={data?.jobs ?? []} loading={loading} />
          <TableFooterLink href="/jobs" label="View all jobs" />
        </TabsContent>
      </Tabs>
    </Card>
  );
}

function TableFooterLink({ href, label }: { href: string; label: string }) {
  return (
    <div className="mt-3 flex justify-end">
      <Button variant="ghost" size="sm" asChild>
        <Link href={href}>{label}</Link>
      </Button>
    </div>
  );
}
