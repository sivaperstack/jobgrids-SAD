"use client";

import * as React from "react";
import { Bell, Check, Mail, MessageSquare, Search, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/empty-state";
import { useMockQuery } from "@/hooks/use-mock-query";
import { systemService } from "@/services/system.service";
import { formatDateTime } from "@/lib/utils";
import type { NotificationItem } from "@/types";

const CHANNEL_ICON = {
  in_app: Bell,
  email: Mail,
  sms: MessageSquare,
} as const;

export default function NotificationsPage() {
  const { data, loading } = useMockQuery(() => systemService.notifications(), []);
  const [items, setItems] = React.useState<NotificationItem[]>([]);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    if (data) setItems(data);
  }, [data]);

  const markRead = (id: string) =>
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const remove = (id: string) => setItems((prev) => prev.filter((n) => n.id !== id));
  const markAll = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  const filter = (channel?: NotificationItem["channel"]) =>
    items.filter(
      (n) =>
        (!channel || n.channel === channel) &&
        n.title.toLowerCase().includes(search.toLowerCase()),
    );

  const renderList = (list: NotificationItem[]) => {
    if (loading) {
      return (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-xl" />
          ))}
        </div>
      );
    }
    if (list.length === 0) {
      return <EmptyState icon={Bell} title="You're all caught up" description="No notifications in this view." />;
    }
    return (
      <div className="space-y-2">
        {list.map((n) => {
          const Icon = CHANNEL_ICON[n.channel];
          return (
            <Card
              key={n.id}
              className={`flex items-start gap-3 p-4 ${n.read ? "" : "border-l-2 border-l-primary"}`}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium">{n.title}</p>
                  {!n.read && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                </div>
                <p className="text-sm text-muted-foreground">{n.body}</p>
                <p className="mt-1 text-xs text-muted-foreground/70">{formatDateTime(n.createdAt)}</p>
              </div>
              <div className="flex items-center gap-1">
                {!n.read && (
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => markRead(n.id)}>
                    <Check className="h-4 w-4" />
                  </Button>
                )}
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => remove(n.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Notification Center" description="In-app, email, and SMS activity.">
        <Button variant="outline" size="sm" className="gap-2" onClick={markAll}>
          <Check className="h-4 w-4" /> Mark all read
        </Button>
      </PageHeader>

      <div className="relative w-full sm:w-80">
        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search notifications…" className="pl-8" />
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="in_app">In-App</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="sms">SMS</TabsTrigger>
        </TabsList>
        <TabsContent value="all">{renderList(filter())}</TabsContent>
        <TabsContent value="in_app">{renderList(filter("in_app"))}</TabsContent>
        <TabsContent value="email">{renderList(filter("email"))}</TabsContent>
        <TabsContent value="sms">{renderList(filter("sms"))}</TabsContent>
      </Tabs>
    </div>
  );
}
