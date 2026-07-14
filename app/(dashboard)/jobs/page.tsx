"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { useMockQuery } from "@/hooks/use-mock-query";
import { systemService } from "@/services/system.service";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Job } from "@/types";

const columns: ColumnDef<Job>[] = [
  { accessorKey: "title", header: "Title", cell: ({ row }) => <span className="font-medium">{row.original.title}</span> },
  { accessorKey: "business", header: "Business" },
  { accessorKey: "location", header: "Location" },
  { accessorKey: "applicants", header: "Applicants" },
  { accessorKey: "budget", header: "Budget", cell: ({ row }) => formatCurrency(row.original.budget) },
  { accessorKey: "status", header: "Status", cell: ({ row }) => <StatusBadge value={row.original.status} /> },
  { accessorKey: "postedAt", header: "Posted", cell: ({ row }) => <span className="text-muted-foreground">{formatDate(row.original.postedAt)}</span> },
];

export default function JobsPage() {
  const [page, setPage] = React.useState(1);
  const { data, loading } = useMockQuery(
    () => systemService.jobs({ page, pageSize: DEFAULT_PAGE_SIZE }),
    [page],
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Jobs" description="All job posts across the platform." />
      <DataTable
        columns={columns}
        data={data?.data ?? []}
        loading={loading}
        page={page}
        pageSize={DEFAULT_PAGE_SIZE}
        total={data?.total}
        onPageChange={setPage}
      />
    </div>
  );
}
