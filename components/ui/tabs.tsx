"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type Tab = { id: string; label: string };

export function Tabs({ tabs, value, onChange, className }: { tabs: Tab[]; value: string; onChange: (id: string) => void; className?: string; }) {
  return (
    <div className={cn("flex items-center gap-1 rounded-lg border bg-white p-1", className)}>
      {tabs.map((t) => (
        <button
          key={t.id}
          className={cn(
            "px-3 py-2 rounded-md text-sm font-medium",
            value === t.id ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          )}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
