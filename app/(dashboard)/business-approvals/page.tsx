"use client";

import { PageHeader } from "@/components/shared/page-header";
import { BusinessTable } from "@/features/businesses/business-table";

export default function BusinessApprovalsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Business Approvals"
        description="Review and action businesses awaiting verification."
      />
      <BusinessTable fixedApproval="pending" />
    </div>
  );
}
