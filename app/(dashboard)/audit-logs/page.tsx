"use client";

import * as React from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/shared/data-table";
import { useMockQuery } from "@/hooks/use-mock-query";
import { useDebounce } from "@/hooks/use-debounce";
import { systemService } from "@/services/system.service";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import { formatDateTime } from "@/lib/utils";
import type { AuditLog } from "@/types";

const columns: ColumnDef<AuditLog>[] = [
  { accessorKey: "admin", header: "Admin", cell: ({ row }) => <span className="font-medium">{row.original.admin}</span> },
  { accessorKey: "action", header: "Action" },
  { accessorKey: "module", header: "Module", cell: ({ row }) => <Badge variant="secondary">{row.original.module}</Badge> },
  { accessorKey: "at", header: "Date", cell: ({ row }) => <span className="text-muted-foreground">{formatDateTime(row.original.at)}</span> },
  { accessorKey: "ip", header: "IP Address", cell: ({ row }) => <span className="font-mono text-xs text-muted-foreground">{row.original.ip}</span> },
  { accessorKey: "device", header: "Device", cell: ({ row }) => <span className="text-muted-foreground">{row.original.device}</span> },
];

export default function AuditLogsPage() {
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");
  const debounced = useDebounce(search, 300);

  React.useEffect(() => setPage(1), [debounced]);

  const { data, loading } = useMockQuery(
    () => systemService.auditLogs({ page, pageSize: DEFAULT_PAGE_SIZE, search: debounced }),
    [page, debounced],
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Audit Logs" description="A complete record of administrative actions." />
      <DataTable
        columns={columns}
        data={data?.data ?? []}
        loading={loading}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search admin or action…"
        page={page}
        pageSize={DEFAULT_PAGE_SIZE}
        total={data?.total}
        onPageChange={setPage}
      />
    </div>
  );
}
