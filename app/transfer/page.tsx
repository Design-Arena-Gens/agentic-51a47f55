"use client";

import { useMemo, useState } from "react";
import { Tabs } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppStore } from "@/lib/store";
import type { Currency, FiatCurrency, CryptoCurrency } from "@/types";
import { CurrencyIcon } from "@/components/currency-icon";

export default function TransferPage() {
  const [tab, setTab] = useState<"fiat" | "crypto">("fiat");
  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold">New transfer</h1>
          <p className="text-muted-foreground">Send fiat or cryptocurrency to recipients.</p>
        </div>
      </div>

      <Tabs
        tabs={[{ id: "fiat", label: "Fiat transfer" }, { id: "crypto", label: "Crypto transfer" }]}
        value={tab}
        onChange={(id) => setTab(id as any)}
      />

      {tab === "fiat" ? <FiatForm /> : <CryptoForm />}
    </div>
  );
}

function FiatForm() {
  const balances = useAppStore((s) => s.balances);
  const recipients = useAppStore((s) => s.recipients.filter((r) => r.type === "fiat"));
  const makeFiatTransfer = useAppStore((s) => s.makeFiatTransfer);

  const [currency, setCurrency] = useState<FiatCurrency>("USD");
  const [amount, setAmount] = useState("");
  const [recipientId, setRecipientId] = useState<string>(recipients[0]?.id ?? "");
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const balance = balances[currency] ?? 0;
  const valid = Number(amount) > 0 && Number(amount) <= balance && recipientId;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setSubmitting(true);
    makeFiatTransfer({ amount: Number(amount), currency, toRecipientId: recipientId, reference });
    setTimeout(() => setSubmitting(false), 1600);
    setAmount("");
    setReference("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Payment details</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={submit}>
            <div className="grid gap-2">
              <label className="label">Currency</label>
              <Select value={currency} onChange={(e) => setCurrency(e.target.value as FiatCurrency)}>
                {(["USD","EUR","GBP"] as const).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Select>
              <div className="text-xs text-muted-foreground">Available: {balance.toLocaleString()} {currency}</div>
            </div>
            <div className="grid gap-2">
              <label className="label">Amount</label>
              <Input inputMode="decimal" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <label className="label">Recipient</label>
              <Select value={recipientId} onChange={(e) => setRecipientId(e.target.value)}>
                {recipients.map((r) => (
                  <option key={r.id} value={r.id}>{r.name} ? {r.details.iban}</option>
                ))}
              </Select>
            </div>
            <div className="grid gap-2">
              <label className="label">Reference (optional)</label>
              <Input placeholder="Invoice #1234" value={reference} onChange={(e) => setReference(e.target.value)} />
            </div>
            <div className="flex justify-end">
              <Button disabled={!valid || submitting}>{submitting ? "Processing..." : "Send fiat"}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Summary kind="fiat" currency={currency} amount={Number(amount) || 0} />
    </div>
  );
}

function CryptoForm() {
  const balances = useAppStore((s) => s.balances);
  const makeCryptoTransfer = useAppStore((s) => s.makeCryptoTransfer);
  const [currency, setCurrency] = useState<CryptoCurrency>("BTC");
  const [amount, setAmount] = useState("");
  const [address, setAddress] = useState("");
  const [network, setNetwork] = useState("Bitcoin");
  const [reference, setReference] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const balance = balances[currency] ?? 0;
  const valid = Number(amount) > 0 && Number(amount) <= balance && address.length > 8;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    setSubmitting(true);
    makeCryptoTransfer({ amount: Number(amount), currency, toAddress: address, network: network as any, reference });
    setTimeout(() => setSubmitting(false), 1800);
    setAmount("");
    setAddress("");
    setReference("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Transfer details</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4" onSubmit={submit}>
            <div className="grid gap-2">
              <label className="label">Asset</label>
              <Select value={currency} onChange={(e) => setCurrency(e.target.value as CryptoCurrency)}>
                {(["BTC","ETH","USDT"] as const).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Select>
              <div className="text-xs text-muted-foreground">Available: {balance.toLocaleString(undefined, { maximumFractionDigits: 8 })} {currency}</div>
            </div>
            <div className="grid gap-2">
              <label className="label">Amount</label>
              <Input inputMode="decimal" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <label className="label">Network</label>
              <Select value={network} onChange={(e) => setNetwork(e.target.value)}>
                <option>Bitcoin</option>
                <option>Ethereum</option>
                <option>Polygon</option>
                <option>Tron</option>
              </Select>
            </div>
            <div className="grid gap-2">
              <label className="label">Recipient address</label>
              <Input placeholder="bc1q... or 0x..." value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <label className="label">Reference (optional)</label>
              <Input placeholder="Notes" value={reference} onChange={(e) => setReference(e.target.value)} />
            </div>
            <div className="flex justify-end">
              <Button disabled={!valid || submitting}>{submitting ? "Broadcasting..." : "Send crypto"}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Summary kind="crypto" currency={currency} amount={Number(amount) || 0} />
    </div>
  );
}

function Summary({ kind, currency, amount }: { kind: "fiat" | "crypto"; currency: Currency; amount: number }) {
  const ex = useAppStore((s) => s.exchangeRates);
  const estimateUsd = amount * (ex[currency] ?? 1);
  const fee = Math.max(kind === "fiat" ? 1.5 : 0.00005, amount * (kind === "fiat" ? 0.001 : 0.0005));
  return (
    <Card>
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Type</div>
            <div className="font-medium capitalize">{kind}</div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Asset</div>
            <div className="flex items-center gap-2 font-medium"><CurrencyIcon code={currency} /> {currency}</div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Amount</div>
            <div className="font-medium">{amount || 0}</div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Fee</div>
            <div className="font-medium">{fee}</div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-muted-foreground">Est. USD value</div>
            <div className="font-medium">${estimateUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
