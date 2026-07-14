"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpCircle, Check, Search, X } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useMockQuery } from "@/hooks/use-mock-query";
import { complaintService } from "@/services/complaints.service";
import { formatDateTime } from "@/lib/utils";

export default function ComplaintDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, loading } = useMockQuery(() => complaintService.getById(id), [id]);
  const [resolveOpen, setResolveOpen] = React.useState(false);
  const [resolution, setResolution] = React.useState("");

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }
  if (!data) return <p className="text-muted-foreground">Complaint not found.</p>;

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => router.back()}>
        <ArrowLeft className="h-4 w-4" /> Back to complaints
      </Button>

      <PageHeader
        title={data.subject}
        description={`${data.reference} · ${data.business}`}
      >
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.success("Marked as investigating")}>
          <Search className="h-4 w-4" /> Investigate
        </Button>
        <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.success("Complaint escalated")}>
          <ArrowUpCircle className="h-4 w-4" /> Escalate
        </Button>
        <Button variant="destructive" size="sm" className="gap-1.5" onClick={() => toast.success("Complaint rejected")}>
          <X className="h-4 w-4" /> Reject
        </Button>
        <Button size="sm" className="gap-1.5" onClick={() => setResolveOpen(true)}>
          <Check className="h-4 w-4" /> Resolve
        </Button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1 h-fit">
          <CardHeader><CardTitle className="text-sm">Details</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <Row label="Priority" node={<StatusBadge value={data.priority} />} />
            <Row label="Status" node={<StatusBadge value={data.status} />} />
            <Row label="Business" value={data.business} />
            <Row label="Employee" value={data.employee} />
            <Row label="Assigned admin" value={data.assignedAdmin} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-sm">Timeline</CardTitle></CardHeader>
          <CardContent>
            <ol className="relative space-y-6 border-l pl-6">
              {data.timeline.map((event) => (
                <li key={event.id} className="relative">
                  <span className="absolute -left-[27px] top-1 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary" />
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{event.action}</p>
                    <span className="text-xs text-muted-foreground">
                      {formatDateTime(event.at)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{event.actor}</p>
                  {event.detail && (
                    <p className="mt-1 text-sm text-muted-foreground">{event.detail}</p>
                  )}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <Dialog open={resolveOpen} onOpenChange={setResolveOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Resolve complaint</DialogTitle>
            <DialogDescription>
              Add a resolution summary. Both parties will be notified.
            </DialogDescription>
          </DialogHeader>
          <textarea
            value={resolution}
            onChange={(e) => setResolution(e.target.value)}
            rows={4}
            placeholder="Describe the outcome and any actions taken…"
            className="w-full resize-none rounded-md border border-input bg-transparent p-2.5 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setResolveOpen(false)}>Cancel</Button>
            <Button
              onClick={() => {
                setResolveOpen(false);
                toast.success("Complaint resolved");
              }}
            >
              Mark resolved
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Row({
  label,
  value,
  node,
}: {
  label: string;
  value?: string;
  node?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      {node ?? <span className="font-medium">{value}</span>}
    </div>
  );
}
