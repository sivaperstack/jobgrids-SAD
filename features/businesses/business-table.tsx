"use client";

import * as React from "react";
import { DataTable } from "@/components/shared/data-table";
import { Select } from "@/components/ui/select";
import { getBusinessColumns } from "./columns";
import { ApprovalDrawer } from "./approval-drawer";
import { useMockQuery } from "@/hooks/use-mock-query";
import { useDebounce } from "@/hooks/use-debounce";
import { businessService } from "@/services/businesses.service";
import { DEFAULT_PAGE_SIZE } from "@/constants";
import type { Business } from "@/types";

interface BusinessTableProps {
  /** Lock the approval filter (e.g. the Approvals page shows only pending). */
  fixedApproval?: string;
}

export function BusinessTable({ fixedApproval }: BusinessTableProps) {
  const [page, setPage] = React.useState(1);
  const [search, setSearch] = React.useState("");
  const [approval, setApproval] = React.useState(fixedApproval ?? "all");
  const [verification, setVerification] = React.useState("all");
  const [drawerBusiness, setDrawerBusiness] = React.useState<Business | null>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const debouncedSearch = useDebounce(search, 300);

  React.useEffect(() => setPage(1), [debouncedSearch, approval, verification]);

  const { data, loading, refetch } = useMockQuery(
    () =>
      businessService.list({
        page,
        pageSize: DEFAULT_PAGE_SIZE,
        search: debouncedSearch,
        approval: fixedApproval ?? approval,
        verification,
      }),
    [page, debouncedSearch, approval, verification, fixedApproval],
  );

  const openReview = (b: Business) => {
    setDrawerBusiness(b);
    setDrawerOpen(true);
  };

  const columns = React.useMemo(() => getBusinessColumns(openReview), []);

  return (
    <>
      <DataTable
        columns={columns}
        data={data?.data ?? []}
        loading={loading}
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search company, owner, or GST…"
        page={page}
        pageSize={DEFAULT_PAGE_SIZE}
        total={data?.total}
        onPageChange={setPage}
        toolbar={
          <>
            {!fixedApproval && (
              <Select
                className="w-40"
                value={approval}
                onValueChange={setApproval}
                options={[
                  { label: "All approvals", value: "all" },
                  { label: "Pending", value: "pending" },
                  { label: "Approved", value: "approved" },
                  { label: "Rejected", value: "rejected" },
                  { label: "Needs info", value: "more_info" },
                ]}
              />
            )}
            <Select
              className="w-40"
              value={verification}
              onValueChange={setVerification}
              options={[
                { label: "All verification", value: "all" },
                { label: "Verified", value: "verified" },
                { label: "In review", value: "in_review" },
                { label: "Unverified", value: "unverified" },
              ]}
            />
          </>
        }
      />

      <ApprovalDrawer
        business={drawerBusiness}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onDecision={() => refetch()}
      />
    </>
  );
}
