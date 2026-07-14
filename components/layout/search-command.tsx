"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, CornerDownLeft } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { NAV_SECTIONS } from "@/constants/navigation";
import { useUiStore } from "@/store/ui-store";

const ALL_ITEMS = NAV_SECTIONS.flatMap((s) => s.items);

export function SearchCommand() {
  const { commandOpen, setCommandOpen } = useUiStore();
  const [query, setQuery] = React.useState("");
  const router = useRouter();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandOpen(!commandOpen);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [commandOpen, setCommandOpen]);

  const results = ALL_ITEMS.filter((i) =>
    i.title.toLowerCase().includes(query.toLowerCase()),
  );

  const go = (href: string) => {
    router.push(href);
    setCommandOpen(false);
    setQuery("");
  };

  return (
    <Dialog open={commandOpen} onOpenChange={setCommandOpen}>
      <DialogContent className="max-w-lg gap-0 p-0">
        <div className="flex items-center gap-2 border-b px-4">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, pages…"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div className="max-h-72 overflow-y-auto p-2 scrollbar-thin">
          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-muted-foreground">
              No matches for &ldquo;{query}&rdquo;
            </p>
          ) : (
            results.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  onClick={() => go(item.href)}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent"
                >
                  <Icon className="h-4 w-4 text-muted-foreground" />
                  {item.title}
                  <CornerDownLeft className="ml-auto h-3.5 w-3.5 text-muted-foreground/50" />
                </button>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
