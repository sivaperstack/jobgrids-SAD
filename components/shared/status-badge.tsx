import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Tone = "default" | "success" | "warning" | "destructive" | "secondary";

const MAP: Record<string, { label: string; tone: Tone }> = {
  // approval
  approved: { label: "Approved", tone: "success" },
  pending: { label: "Pending", tone: "warning" },
  rejected: { label: "Rejected", tone: "destructive" },
  more_info: { label: "Needs Info", tone: "secondary" },
  // verification
  verified: { label: "Verified", tone: "success" },
  unverified: { label: "Unverified", tone: "secondary" },
  in_review: { label: "In Review", tone: "warning" },
  // account
  active: { label: "Active", tone: "success" },
  suspended: { label: "Suspended", tone: "warning" },
  blocked: { label: "Blocked", tone: "destructive" },
  inactive: { label: "Inactive", tone: "secondary" },
  // kyc
  // complaints
  open: { label: "Open", tone: "warning" },
  investigating: { label: "Investigating", tone: "default" },
  resolved: { label: "Resolved", tone: "success" },
  // priority
  high: { label: "High", tone: "destructive" },
  medium: { label: "Medium", tone: "warning" },
  low: { label: "Low", tone: "secondary" },
  // jobs / applications
  in_progress: { label: "In Progress", tone: "default" },
  completed: { label: "Completed", tone: "success" },
  cancelled: { label: "Cancelled", tone: "secondary" },
  applied: { label: "Applied", tone: "secondary" },
  shortlisted: { label: "Shortlisted", tone: "default" },
  hired: { label: "Hired", tone: "success" },
};

export function StatusBadge({ value, className }: { value: string; className?: string }) {
  const cfg = MAP[value] ?? { label: value, tone: "secondary" as Tone };
  return (
    <Badge variant={cfg.tone} className={cn("capitalize", className)}>
      <span
        className={cn("h-1.5 w-1.5 rounded-full", {
          "bg-success": cfg.tone === "success",
          "bg-warning": cfg.tone === "warning",
          "bg-destructive": cfg.tone === "destructive",
          "bg-primary": cfg.tone === "default",
          "bg-muted-foreground": cfg.tone === "secondary",
        })}
      />
      {cfg.label}
    </Badge>
  );
}
