"use client";

import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  KeyRound,
  Mail,
  Pause,
  Phone,
  Play,
  ShieldOff,
  Star,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { useMockQuery } from "@/hooks/use-mock-query";
import { employeeService } from "@/services/employees.service";
import { formatDate, initials } from "@/lib/utils";

export default function EmployeeProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, loading } = useMockQuery(() => employeeService.getById(id), [id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }
  if (!data) return <p className="text-muted-foreground">Employee not found.</p>;

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" className="-ml-2" onClick={() => router.back()}>
        <ArrowLeft className="h-4 w-4" /> Back to employees
      </Button>

      <Card>
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-14 w-14">
              <AvatarFallback className="text-lg">{initials(data.name)}</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <h1 className="text-xl font-semibold">{data.name}</h1>
              <p className="text-sm text-muted-foreground">{data.business}</p>
              <div className="flex items-center gap-2">
                <StatusBadge value={data.status} />
                <StatusBadge value={data.kyc} />
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" /> {data.rating}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.success("Employee activated")}>
              <Play className="h-4 w-4" /> Activate
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.success("Employee suspended")}>
              <Pause className="h-4 w-4" /> Suspend
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => toast.success("Reset link sent")}>
              <KeyRound className="h-4 w-4" /> Reset password
            </Button>
            <Button variant="destructive" size="sm" className="gap-1.5" onClick={() => toast.success("Employee blocked")}>
              <ShieldOff className="h-4 w-4" /> Block
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="jobs">Completed jobs</TabsTrigger>
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="complaints">Complaints</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader><CardTitle className="text-sm">Contact information</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <Row icon={Mail} label="Email" value={data.email} />
                <Row icon={Phone} label="Phone" value={data.phone} />
                <Row label="Joined" value={formatDate(data.joinedAt)} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle className="text-sm">Performance</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <Row label="Completed jobs" value={String(data.completedJobs)} />
                <Row label="Average rating" value={`★ ${data.rating}`} />
                <Row label="KYC status" value={data.kyc} capitalize />
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="jobs">
          <EmptyState title="Job history loads from the backend" description="Connect the jobs endpoint to list this worker's completed shifts." />
        </TabsContent>
        <TabsContent value="timeline">
          <EmptyState title="Activity timeline" description="Account events will appear here once the audit stream is connected." />
        </TabsContent>
        <TabsContent value="complaints">
          <EmptyState title="No complaints on record" description="Complaints involving this employee will surface here." />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  capitalize,
}: {
  icon?: React.ElementType;
  label: string;
  value: string;
  capitalize?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        {Icon && <Icon className="h-4 w-4" />} {label}
      </span>
      <span className={`text-sm font-medium ${capitalize ? "capitalize" : ""}`}>{value}</span>
    </div>
  );
}
