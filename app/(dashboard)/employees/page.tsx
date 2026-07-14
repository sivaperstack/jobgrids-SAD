"use client";

import * as React from "react";
import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { Download, MoreHorizontal, ShieldOff, Pause, Play, KeyRound } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { DataTable } from "@/components/shared/data-table";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { employeeService } from "@/services/employees.service";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import { initials } from "@/lib/utils";
import type { Employee } from "@/types";

const columns: ColumnDef<Employee>[] = [
  {
    accessorKey: "name",
    header: "Employee",
    cell: ({ row }) => (
      <div className="flex items-center gap-2.5">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="text-[11px]">{initials(row.original.name)}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <Link href={`/employees/${row.original.id}`} className="font-medium hover:underline">
            {row.original.name}
          </Link>
          <span className="text-xs text-muted-foreground">{row.original.email}</span>
        </div>
      </div>
    ),
  },
  { accessorKey: "business", header: "Business" },
  {
    accessorKey: "rating",
    header: "Rating",
    cell: ({ row }) => <span>★ {row.original.rating}</span>,
  },
  { accessorKey: "completedJobs", header: "Completed" },
  {
    accessorKey: "kyc",
    header: "KYC",
    cell: ({ row }) => <StatusBadge value={row.original.kyc} />,
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusBadge value={row.original.status} />,
  },
  {
    id: "actions",
    header: "",
    enableHiding: false,
    cell: ({ row }) => (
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
              <Play className="h-4 w-4" /> Activate
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Pause className="h-4 w-4" /> Suspend
            </DropdownMenuItem>
            <DropdownMenuItem>
              <KeyRound className="h-4 w-4" /> Reset password
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:text-destructive">
              <ShieldOff className="h-4 w-4" /> Block
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    ),
  },
];

export default function EmployeesPage() {
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const debounced = useDebounce(search, 300);

  React.useEffect(() => setPage(1), [debounced, status]);

  const { data, loading } = useMockQuery(
    () => employeeService.list({ page, pageSize: DEFAULT_PAGE_SIZE, search: debounced, status }),
    [page, debounced, status],
  );

  return (
    <div className="space-y-6">
      <PageHeader title="Employees" description="All workers registered across businesses.">
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
      </PageHeader>

      <DataTable
        columns={columns}
        data={data?.data ?? []}
        loading={loading}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search name or business…"
        page={page}
        pageSize={DEFAULT_PAGE_SIZE}
        total={data?.total}
        onPageChange={setPage}
        toolbar={
          <Select
            className="w-36"
            value={status}
            onValueChange={setStatus}
            options={[
              { label: "All statuses", value: "all" },
              { label: "Active", value: "active" },
              { label: "Suspended", value: "suspended" },
              { label: "Blocked", value: "blocked" },
              { label: "Inactive", value: "inactive" },
            ]}
          />
        }
      />
    </div>
  );
}
