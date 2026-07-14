"use client";

import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, MoreHorizontal, Check, X, FileQuestion } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate } from "@/lib/utils";
import type { Business } from "@/types";

export function getBusinessColumns(
  onReview: (b: Business) => void,
): ColumnDef<Business>[] {
  return [
    {
      accessorKey: "name",
      header: "Company",
      cell: ({ row }) => (
        <div className="flex flex-col">
          <Link
            href={`/businesses/${row.original.id}`}
            className="font-medium hover:underline"
          >
            {row.original.name}
          </Link>
          <span className="text-xs text-muted-foreground">{row.original.city}</span>
        </div>
      ),
    },
    {
      accessorKey: "gstNumber",
      header: "GST Number",
      cell: ({ row }) => (
        <span className="font-mono text-xs text-muted-foreground">
          {row.original.gstNumber}
        </span>
      ),
    },
    { accessorKey: "owner", header: "Owner" },
    {
      accessorKey: "email",
      header: "Contact",
      cell: ({ row }) => (
        <div className="flex flex-col text-xs">
          <span>{row.original.email}</span>
          <span className="text-muted-foreground">{row.original.phone}</span>
        </div>
      ),
    },
    {
      accessorKey: "registeredAt",
      header: "Registered",
      cell: ({ row }) => (
        <span className="text-muted-foreground">
          {formatDate(row.original.registeredAt)}
        </span>
      ),
    },
    {
      accessorKey: "verification",
      header: "Verification",
      cell: ({ row }) => <StatusBadge value={row.original.verification} />,
    },
    {
      accessorKey: "approval",
      header: "Approval",
      cell: ({ row }) => <StatusBadge value={row.original.approval} />,
    },
    {
      id: "actions",
      header: "",
      enableHiding: false,
      cell: ({ row }) => {
        const b = row.original;
        return (
          <div className="flex justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">Open actions</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={`/businesses/${b.id}`}>
                    <Eye className="h-4 w-4" /> View details
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onReview(b)}>
                  <Check className="h-4 w-4" /> Review approval
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileQuestion className="h-4 w-4" /> Request documents
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <X className="h-4 w-4" /> Reject
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        );
      },
    },
  ];
}
