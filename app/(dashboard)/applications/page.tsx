"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { useMockQuery } from "@/hooks/use-mock-query";
import { systemService } from "@/services/system.service";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import { formatDate } from "@/lib/utils";
import type { Application } from "@/types";

const columns: ColumnDef<Application>[] = [
  { accessorKey: "candidate", header: "Candidate", cell: ({ row }) => <span className="font-medium">{row.original.candidate}</span> },
  { accessorKey: "job", header: "Job" },
  { accessorKey: "business", header: "Business" },
  {
    accessorKey: "matchScore",
    header: "Match",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary" style={{ width: `${row.original.matchScore}%` }} />
        </div>
        <span className="text-xs text-muted-foreground">{row.original.matchScore}%</span>
      </div>
    ),
  },
  { accessorKey: "status", header: "Status", cell: ({ row }) => <StatusBadge value={row.original.status} /> },
  { accessorKey: "appliedAt", header: "Applied", cell: ({ row }) => <span className="text-muted-foreground">{formatDate(row.original.appliedAt)}</span> },
];

export default function ApplicationsPage() {
  const [page, setPage] = React.useState(1);
  const { data, loading } = useMockQuery(
    () => systemService.applications({ page, pageSize: DEFAULT_PAGE_SIZE }),
    [page],
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Applications" description="Candidate applications to open jobs." />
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
