"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Search, Check, X, ArrowUpCircle } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMockQuery } from "@/hooks/use-mock-query";
import { useDebounce } from "@/hooks/use-debounce";
import { complaintService } from "@/services/complaints.service";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import { formatDate } from "@/lib/utils";
import type { Complaint } from "@/types";

const columns: ColumnDef<Complaint>[] = [
  {
    accessorKey: "reference",
    header: "ID",
    cell: ({ row }) => (
      <Link href={`/complaints/${row.original.id}`} className="font-mono text-xs font-medium hover:underline">
        {row.original.reference}
      </Link>
    ),
  },
  {
    accessorKey: "subject",
    header: "Subject",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.original.subject}</span>
        <span className="text-xs text-muted-foreground">{row.original.business}</span>
      </div>
    ),
  },
  { accessorKey: "employee", header: "Employee" },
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
  { accessorKey: "assignedAdmin", header: "Assigned" },
  {
    accessorKey: "createdAt",
    header: "Created",
    cell: ({ row }) => (
      <span className="text-muted-foreground">{formatDate(row.original.createdAt)}</span>
    ),
  },
  {
    id: "actions",
    header: "",
    enableHiding: false,
    cell: () => (
      <div className="flex justify-end">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Search className="h-4 w-4" /> Investigate
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ArrowUpCircle className="h-4 w-4" /> Escalate
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Check className="h-4 w-4" /> Resolve
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <X className="h-4 w-4" /> Reject
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
];

export default function ComplaintsPage() {
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");
  const [priority, setPriority] = React.useState("all");
  const [status, setStatus] = React.useState("all");
  const debounced = useDebounce(search, 300);

  React.useEffect(() => setPage(1), [debounced, priority, status]);

  const { data, loading } = useMockQuery(
    () =>
      complaintService.list({
        page,
        pageSize: DEFAULT_PAGE_SIZE,
        search: debounced,
        priority,
        status,
      }),
    [page, debounced, priority, status],
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Complaint Center" description="Track, investigate, and resolve disputes." />

      <DataTable
        columns={columns}
        data={data?.data ?? []}
        loading={loading}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search subject or business…"
        page={page}
        pageSize={DEFAULT_PAGE_SIZE}
        total={data?.total}
        onPageChange={setPage}
        toolbar={
          <>
            <Select
              className="w-32"
              value={priority}
              onValueChange={setPriority}
              options={[
                { label: "All priority", value: "all" },
                { label: "High", value: "high" },
                { label: "Medium", value: "medium" },
                { label: "Low", value: "low" },
              ]}
            />
            <Select
              className="w-36"
              value={status}
              onValueChange={setStatus}
              options={[
                { label: "All statuses", value: "all" },
                { label: "Open", value: "open" },
                { label: "Investigating", value: "investigating" },
                { label: "Resolved", value: "resolved" },
                { label: "Rejected", value: "rejected" },
              ]}
            />
          </>
        }
      />
    </div>
  );
}
