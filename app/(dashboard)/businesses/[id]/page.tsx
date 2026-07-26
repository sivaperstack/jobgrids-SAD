"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Check,
  FileQuestion,
  FileText,
  ImageIcon,
  Mail,
  MapPin,
  Phone,
  Star,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { DocumentPreview } from "@/features/businesses/document-preview";
import { useMockQuery } from "@/hooks/use-mock-query";
import { businessService } from "@/services/businesses.service";
import { formatDate } from "@/lib/utils";
import type { Business, BusinessDocument } from "@/types";

export default function BusinessDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, loading } = useMockQuery(() => businessService.getById(id), [id]);
  const [preview, setPreview] = React.useState<BusinessDocument | null>(null);
  const [confirm, setConfirm] = React.useState<null | Business["approval"]>(null);

  if (loading) return <DetailsSkeleton />;
  if (!data) {
    return (
      <div className="space-y-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <p className="text-muted-foreground">Business not found.</p>
      </div>
    );
  }

  const decide = async (approval: Business["approval"]) => {
    try {
      await businessService.updateApproval(id, approval);
      const verb =
        approval === "approved" ? "approved" : approval === "rejected" ? "rejected" : "flagged";
      toast.success(`${data.name} ${verb}`);
      window.location.reload();
    } catch (e) {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => router.back()}>
        <ArrowLeft className="h-4 w-4" /> Back to businesses
      </Button>

      <div className="flex items-center gap-4">
        {data.logoUrl ? (
          <img src={data.logoUrl} alt={data.name} className="h-16 w-16 rounded-xl object-cover border border-border" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-border bg-muted">
            <Building2 className="h-8 w-8 text-muted-foreground" />
          </div>
        )}
        <PageHeader title={data.name} description={`${data.city} · Registered ${formatDate(data.registeredAt)}`}>
        {data.approval !== "approved" ? (
          <>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setConfirm("more_info")}>
              <FileQuestion className="h-4 w-4" /> Request docs
            </Button>
            <Button variant="destructive" size="sm" className="gap-1.5" onClick={() => setConfirm("rejected")}>
              <X className="h-4 w-4" /> Reject
            </Button>
            <Button size="sm" className="gap-1.5" onClick={() => setConfirm("approved")}>
              <Check className="h-4 w-4" /> Approve
            </Button>
          </>
        ) : (
          <Button variant="destructive" size="sm" className="gap-1.5" onClick={() => setConfirm("rejected")}>
            <X className="h-4 w-4" /> Inactivate Business
          </Button>
        )}
      </PageHeader>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge value={data.verification} />
        <StatusBadge value={data.approval} />
        <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {data.rating}
        </span>
        <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
          <Users className="h-3.5 w-3.5" /> {data.employees} employees
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="checklist">Checklist</TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Company information</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                  <Info icon={Building2} label="Legal name" value={data.name} />
                  <Info label="GST number" value={data.gstNumber} mono />
                  <Info icon={Users} label="Owner" value={data.owner} />
                  <Info label="Plan" value={data.plan} capitalize />
                  <Info icon={Mail} label="Email" value={data.email} />
                  <Info icon={Phone} label="Phone" value={data.phone} />
                  <Info icon={MapPin} label="City" value={data.city} />
                  <Info label="Active jobs" value={String(data.activeJobs)} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Uploaded documents</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3 sm:grid-cols-2">
                  {data.documents.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => setPreview(doc)}
                      className="flex items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-muted/50"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted">
                        {doc.type === "pdf" ? (
                          <FileText className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ImageIcon className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.category}</p>
                      </div>
                      <StatusBadge value={doc.verified ? "verified" : "unverified"} />
                    </button>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="checklist">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Verification checklist</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {[
                    "GST number verified",
                    "Business license valid",
                    "Owner identity confirmed",
                    "Contact details reachable",
                    "No duplicate registration",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 py-1">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success/15">
                        <Check className="h-3 w-3 text-success" />
                      </span>
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Admin notes */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-sm">Admin notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.notes.length === 0 ? (
              <p className="text-sm text-muted-foreground">No notes yet.</p>
            ) : (
              data.notes.map((note) => (
                <div key={note.id} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{note.author}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(note.createdAt)}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{note.message}</p>
                  <Separator className="mt-3" />
                </div>
              ))
            )}
            <textarea
              placeholder="Add a note…"
              rows={3}
              className="w-full resize-none rounded-md border border-input bg-transparent p-2.5 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button size="sm" className="w-full">
              Save note
            </Button>
          </CardContent>
        </Card>
      </div>

      <DocumentPreview document={preview} onOpenChange={(o) => !o && setPreview(null)} />

      <ConfirmDialog
        open={confirm !== null}
        onOpenChange={(o) => !o && setConfirm(null)}
        title={
          confirm === "approved"
            ? "Approve this business?"
            : confirm === "rejected"
              ? data.approval === "approved" ? "Inactivate this business?" : "Reject this business?"
              : "Request more documents?"
        }
        confirmLabel={confirm === "approved" ? "Approve" : confirm === "rejected" ? (data.approval === "approved" ? "Inactivate" : "Reject") : "Send"}
        destructive={confirm === "rejected"}
        onConfirm={() => confirm && decide(confirm)}
      />
    </div>
  );
}

function Info({
  icon: Icon,
  label,
  value,
  mono,
  capitalize,
}: {
  icon?: React.ElementType;
  label: string;
  value: string;
  mono?: boolean;
  capitalize?: boolean;
}) {
  return (
    <div className="flex items-start gap-2.5">
      {Icon && <Icon className="mt-0.5 h-4 w-4 text-muted-foreground" />}
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={`text-sm ${mono ? "font-mono text-xs" : ""} ${capitalize ? "capitalize" : ""}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-16 w-full" />
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-96 lg:col-span-2" />
        <Skeleton className="h-96" />
      </div>
    </div>
  );
}
