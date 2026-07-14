"use client";

import { FileText, ImageIcon, Download } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { formatDate } from "@/lib/utils";
import type { BusinessDocument } from "@/types";

export function DocumentPreview({
  document,
  onOpenChange,
}: {
  document: BusinessDocument | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={!!document} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        {document && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {document.type === "pdf" ? (
                  <FileText className="h-4 w-4 text-primary" />
                ) : (
                  <ImageIcon className="h-4 w-4 text-primary" />
                )}
                {document.name}
              </DialogTitle>
            </DialogHeader>

            {/* Placeholder viewport — wire to a real PDF/image URL when available */}
            <div className="flex aspect-[4/3] items-center justify-center rounded-lg border bg-muted/40">
              <div className="text-center">
                {document.type === "pdf" ? (
                  <FileText className="mx-auto h-10 w-10 text-muted-foreground/50" />
                ) : (
                  <ImageIcon className="mx-auto h-10 w-10 text-muted-foreground/50" />
                )}
                <p className="mt-2 text-sm text-muted-foreground">
                  {document.type === "pdf" ? "PDF preview" : "Image preview"}
                </p>
                <p className="text-xs text-muted-foreground/70">
                  Renders here once connected to storage
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3 text-muted-foreground">
                <span>{document.category}</span>
                <span>·</span>
                <span>Uploaded {formatDate(document.uploadedAt)}</span>
                <StatusBadge value={document.verified ? "verified" : "unverified"} />
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" /> Download
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
