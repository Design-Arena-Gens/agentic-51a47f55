"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function Modal({ open, onClose, title, children, className }: { open: boolean; onClose: () => void; title?: string; children: React.ReactNode; className?: string; }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute inset-0 grid place-items-center p-4">
        <div className={cn("w-full max-w-lg rounded-lg border bg-white shadow-xl", className)}>
          {title ? (
            <div className="px-5 pt-4 pb-2 border-b">
              <h3 className="text-base font-semibold">{title}</h3>
            </div>
          ) : null}
          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
