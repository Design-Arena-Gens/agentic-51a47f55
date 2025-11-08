"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";

export function AddRecipientForm({ onAdded }: { onAdded?: () => void }) {
  const addRecipient = useAppStore((s) => s.addRecipient);
  const [type, setType] = useState<"fiat" | "crypto">("fiat");
  const [name, setName] = useState("");
  const [iban, setIban] = useState("");
  const [swift, setSwift] = useState("");
  const [address, setAddress] = useState("");
  const [network, setNetwork] = useState("Ethereum");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    if (type === "fiat" && !iban.trim()) return;
    if (type === "crypto" && !address.trim()) return;
    addRecipient({
      name,
      type,
      details:
        type === "fiat"
          ? { iban, swift }
          : { address, network: network as any },
    });
    onAdded?.();
  }

  return (
    <form className="space-y-4" onSubmit={submit}>
      <div className="grid gap-2">
        <label className="label">Type</label>
        <Select value={type} onChange={(e) => setType(e.target.value as any)}>
          <option value="fiat">Fiat</option>
          <option value="crypto">Crypto</option>
        </Select>
      </div>
      <div className="grid gap-2">
        <label className="label">Display name</label>
        <Input placeholder="e.g. Acme Corp" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      {type === "fiat" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="label">IBAN</label>
            <Input placeholder="IBAN" value={iban} onChange={(e) => setIban(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <label className="label">SWIFT</label>
            <Input placeholder="SWIFT/BIC" value={swift} onChange={(e) => setSwift(e.target.value)} />
          </div>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-2">
            <label className="label">Address</label>
            <Input placeholder="0x..." value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <label className="label">Network</label>
            <Select value={network} onChange={(e) => setNetwork(e.target.value)}>
              <option>Ethereum</option>
              <option>Bitcoin</option>
              <option>Polygon</option>
              <option>Tron</option>
            </Select>
          </div>
        </div>
      )}
      <div className="flex justify-end gap-2">
        <Button type="submit">Add recipient</Button>
      </div>
    </form>
  );
}
