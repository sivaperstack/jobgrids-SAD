"use client";

import * as React from "react";
import { Check, X, FileQuestion, Building2 } from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/shared/status-badge";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { businessService } from "@/services/businesses.service";
import type { Business } from "@/types";

const CHECKLIST = [
  "GST number verified with tax authority",
  "Business license is valid and current",
  "Owner identity confirmed",
  "Contact details reachable",
  "No duplicate registration found",
];

export function ApprovalDrawer({
  business,
  open,
  onOpenChange,
  onDecision,
}: {
  business: Business | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDecision?: (id: string, approval: Business["approval"]) => void;
}) {
  const [checked, setChecked] = React.useState<Record<number, boolean>>({});
  const [confirm, setConfirm] = React.useState<null | Business["approval"]>(null);

  React.useEffect(() => {
    setChecked({});
  }, [business?.id]);

  if (!business) return null;

  const decide = async (approval: Business["approval"]) => {
    await businessService.updateApproval(business.id, approval);
    onDecision?.(business.id, approval);
    const verb =
      approval === "approved"
        ? "approved"
        : approval === "rejected"
          ? "rejected"
          : "flagged for more documents";
    toast.success(`${business.name} ${verb}`);
    onOpenChange(false);
  };

  const allChecked = CHECKLIST.every((_, i) => checked[i]);

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <SheetTitle>{business.name}</SheetTitle>
                <SheetDescription>{business.owner} · {business.city}</SheetDescription>
              </div>
            </div>
          </SheetHeader>

          <div className="flex-1 space-y-5 overflow-y-auto px-6 scrollbar-thin">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <Field label="GST" value={business.gstNumber} mono />
              <Field label="Plan" value={business.plan} />
              <Field label="Email" value={business.email} />
              <Field label="Phone" value={business.phone} />
            </div>

            <div className="flex items-center gap-2">
              <StatusBadge value={business.verification} />
              <StatusBadge value={business.approval} />
            </div>

            <Separator />

            <div className="space-y-2">
              <p className="text-sm font-medium">Verification checklist</p>
              {CHECKLIST.map((item, i) => (
                <label
                  key={i}
                  className="flex cursor-pointer items-start gap-2.5 rounded-md p-1.5 hover:bg-muted/50"
                >
                  <input
                    type="checkbox"
                    checked={!!checked[i]}
                    onChange={(e) =>
                      setChecked((prev) => ({ ...prev, [i]: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-input accent-[hsl(var(--primary))]"
                  />
                  <span className="text-sm">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <SheetFooter className="flex-col gap-2 sm:flex-col">
            {!allChecked && (
              <p className="text-xs text-muted-foreground">
                Complete the checklist to enable approval.
              </p>
            )}
            <div className="grid w-full grid-cols-3 gap-2">
              <Button
                variant="outline"
                className="gap-1.5"
                onClick={() => setConfirm("more_info")}
              >
                <FileQuestion className="h-4 w-4" /> Info
              </Button>
              <Button
                variant="destructive"
                className="gap-1.5"
                onClick={() => setConfirm("rejected")}
              >
                <X className="h-4 w-4" /> Reject
              </Button>
              <Button
                className="gap-1.5"
                disabled={!allChecked}
                onClick={() => setConfirm("approved")}
              >
                <Check className="h-4 w-4" /> Approve
              </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      <ConfirmDialog
        open={confirm !== null}
        onOpenChange={(o) => !o && setConfirm(null)}
        title={
          confirm === "approved"
            ? "Approve this business?"
            : confirm === "rejected"
              ? "Reject this business?"
              : "Request more documents?"
        }
        description={
          confirm === "approved"
            ? "The business will be able to post jobs and hire immediately."
            : confirm === "rejected"
              ? "The owner will be notified and can re-submit their application."
              : "The owner will be asked to upload additional verification documents."
        }
        confirmLabel={
          confirm === "approved"
            ? "Approve"
            : confirm === "rejected"
              ? "Reject"
              : "Send request"
        }
        destructive={confirm === "rejected"}
        onConfirm={() => confirm && decide(confirm)}
      />
    </>
  );
}

function Field({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={mono ? "font-mono text-xs" : "text-sm capitalize"}>{value}</p>
    </div>
  );
}
