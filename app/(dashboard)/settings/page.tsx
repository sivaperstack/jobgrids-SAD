"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account and platform preferences." />

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="roles">Roles &amp; Permissions</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="theme">Theme</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <SettingsCard title="General">
            <FieldRow label="Platform name">
              <Input defaultValue="Workforce Admin" className="max-w-xs" />
            </FieldRow>
            <FieldRow label="Support email">
              <Input defaultValue="support@workforce.io" className="max-w-xs" />
            </FieldRow>
            <FieldRow label="Default timezone">
              <Input defaultValue="UTC+00:00" className="max-w-xs" />
            </FieldRow>
            <SaveBar />
          </SettingsCard>
        </TabsContent>

        <TabsContent value="profile">
          <SettingsCard title="Profile">
            <FieldRow label="Full name"><Input defaultValue="Sana Ahmed" className="max-w-xs" /></FieldRow>
            <FieldRow label="Email"><Input defaultValue="superadmin@workforce.io" className="max-w-xs" /></FieldRow>
            <FieldRow label="Phone"><Input defaultValue="+1 (555) 010-2233" className="max-w-xs" /></FieldRow>
            <SaveBar />
          </SettingsCard>
        </TabsContent>

        <TabsContent value="security">
          <SettingsCard title="Security">
            <ToggleRow label="Two-factor authentication" description="Require a one-time code at sign-in." defaultChecked />
            <ToggleRow label="Login alerts" description="Email me on sign-in from a new device." defaultChecked />
            <Separator />
            <div className="space-y-3 pt-2">
              <Label>Change password</Label>
              <Input type="password" placeholder="Current password" className="max-w-xs" />
              <Input type="password" placeholder="New password" className="max-w-xs" />
            </div>
            <SaveBar label="Update security" />
          </SettingsCard>
        </TabsContent>

        <TabsContent value="roles">
          <SettingsCard title="Roles & Permissions">
            <div className="space-y-3">
              {[
                { role: "Super Admin", perms: "Full access", count: 2 },
                { role: "Approvals Manager", perms: "Businesses, Complaints", count: 5 },
                { role: "Support Agent", perms: "Complaints, Notifications", count: 12 },
                { role: "Analyst", perms: "Reports, Revenue (read-only)", count: 4 },
              ].map((r) => (
                <div key={r.role} className="flex items-center justify-between rounded-lg border p-4">
                  <div>
                    <p className="text-sm font-medium">{r.role}</p>
                    <p className="text-xs text-muted-foreground">{r.perms}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">{r.count} members</Badge>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </div>
              ))}
            </div>
          </SettingsCard>
        </TabsContent>

        <TabsContent value="notifications">
          <SettingsCard title="Notification preferences">
            <ToggleRow label="New business approvals" description="Alert when a business needs review." defaultChecked />
            <ToggleRow label="High-priority complaints" description="Alert on escalations." defaultChecked />
            <ToggleRow label="Weekly digest" description="Summary of platform activity every Monday." />
            <ToggleRow label="Revenue milestones" description="Notify on MRR milestones." defaultChecked />
            <SaveBar />
          </SettingsCard>
        </TabsContent>

        <TabsContent value="theme">
          <SettingsCard title="Appearance">
            <ThemePicker />
          </SettingsCard>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SettingsCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader><CardTitle className="text-sm">{title}</CardTitle></CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function ToggleRow({
  label,
  description,
  defaultChecked,
}: {
  label: string;
  description: string;
  defaultChecked?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

function SaveBar({ label = "Save changes" }: { label?: string }) {
  return (
    <div className="flex justify-end pt-2">
      <Button size="sm" onClick={() => toast.success("Settings saved")}>{label}</Button>
    </div>
  );
}

function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const options = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ];
  return (
    <div className="grid grid-cols-3 gap-3 sm:max-w-md">
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => setTheme(o.value)}
          className={cn(
            "flex flex-col items-center gap-2 rounded-lg border p-4 text-sm transition-colors hover:bg-muted/50",
            theme === o.value && "border-primary ring-1 ring-primary",
          )}
        >
          <o.icon className="h-5 w-5" />
          {o.label}
        </button>
      ))}
    </div>
  );
}
