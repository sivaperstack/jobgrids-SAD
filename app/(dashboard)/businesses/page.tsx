"use client";

import { Download, Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { BusinessTable } from "@/features/businesses/business-table";

export default function BusinessesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Businesses"
        description="Every registered business on the platform."
      >
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" /> Export
        </Button>
        <Button size="sm" className="gap-2">
          <Plus className="h-4 w-4" /> Add business
        </Button>
      </PageHeader>
      <BusinessTable />
    </div>
  );
}
