"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { AddRecipientForm } from "@/components/add-recipient-form";
import { useAppStore } from "@/lib/store";

export default function RecipientsPage() {
  const recipients = useAppStore((s) => s.recipients);
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Recipients</h1>
          <p className="text-muted-foreground">Manage beneficiary bank accounts and crypto addresses.</p>
        </div>
        <Button onClick={() => setOpen(true)}>Add recipient</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Saved recipients</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recipients.map((r) => (
              <div key={r.id} className="rounded-lg border p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold">{r.name}</div>
                    <div className="text-xs text-muted-foreground capitalize">{r.type}</div>
                  </div>
                  {r.type === "fiat" ? (
                    <span className="badge">IBAN</span>
                  ) : (
                    <span className="badge">{r.details.network}</span>
                  )}
                </div>
                <div className="mt-3 text-sm text-muted-foreground break-all">
                  {r.type === "fiat" ? (
                    <div>
                      <div>{r.details.iban}</div>
                      <div>SWIFT: {r.details.swift}</div>
                    </div>
                  ) : (
                    <div>
                      <div>{r.details.address}</div>
                      <div>Network: {r.details.network}</div>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {recipients.length === 0 && (
              <div className="text-sm text-muted-foreground">No recipients yet.</div>
            )}
          </div>
        </CardContent>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Add recipient">
        <AddRecipientForm onAdded={() => setOpen(false)} />
      </Modal>
    </div>
  );
}
