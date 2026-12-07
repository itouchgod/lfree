"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { AppCard } from "@/components/app-card";
import type { App } from "@/lib/data/apps";

interface AppBrowserLabels {
  searchPlaceholder: string;
  allCategories: string;
  allStatuses: string;
  filters: string;
  empty: string;
  showing: string;
  result: string;
  results: string;
  reset: string;
  statusLabels: Record<App["status"], string>;
}

interface AppBrowserProps {
  apps: App[];
  labels: AppBrowserLabels;
}

export function AppBrowser({ apps, labels }: AppBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");

  const categories = useMemo(
    () => Array.from(new Set(apps.map((app) => app.category))).sort(),
    [apps]
  );
  const statuses = useMemo(
    () => Array.from(new Set(apps.map((app) => app.status))),
    [apps]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesQuery =
        !needle ||
        [app.name, app.tagline, app.description, app.type, app.category, ...app.tags]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      const matchesCategory = category === "all" || app.category === category;
      const matchesStatus = status === "all" || app.status === status;
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [apps, category, query, status]);

  const resultLabel = filtered.length === 1 ? labels.result : labels.results;
  const hasFilters = Boolean(query.trim()) || category !== "all" || status !== "all";
  const filterClass = "min-h-11 rounded-xl border border-border bg-card px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-ring";

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setStatus("all");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-card/60 p-2">
        <div className="relative min-w-0 flex-[1_1_9rem]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            aria-label={labels.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.searchPlaceholder}
            className="h-11 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          />
        </div>

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-label={labels.filters}
          className={filterClass}
        >
          <option value="all">{labels.allCategories}</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        {statuses.length > 1 && (
          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label={labels.allStatuses}
            className={filterClass}
          >
            <option value="all">{labels.allStatuses}</option>
            {statuses.map((item) => (
              <option key={item} value={item}>{labels.statusLabels[item]}</option>
            ))}
          </select>
        )}
      </div>

      <div className={hasFilters ? "flex items-center justify-between gap-3" : "sr-only"}>
        <p role="status" className="text-sm text-muted-foreground">
          {labels.showing} {filtered.length} {resultLabel}
        </p>
        {hasFilters && (
          <button type="button" onClick={resetFilters} className="min-h-10 text-sm font-medium text-primary hover:underline">
            {labels.reset}
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          {labels.empty}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
          {filtered.map((app) => (
            <AppCard
              key={app.slug}
              app={app}
              statusLabel={labels.statusLabels[app.status]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
