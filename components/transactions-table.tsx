"use client";

import { useMemo, useState } from "react";
import { useAppStore } from "@/lib/store";
import type { Currency } from "@/types";
import { CurrencyIcon } from "@/components/currency-icon";

export function TransactionsTable({ limit }: { limit?: number }) {
  const transactions = useAppStore((s) => s.transactions);
  const [q, setQ] = useState("");
  const [type, setType] = useState<string>("all");
  const [currency, setCurrency] = useState<string>("all");

  const filtered = useMemo(() => {
    return transactions
      .filter((t) => (type === "all" ? true : t.kind === type))
      .filter((t) => (currency === "all" ? true : t.currency === (currency as Currency)))
      .filter((t) => (q ? (t.to?.toLowerCase().includes(q.toLowerCase()) || t.reference?.toLowerCase().includes(q.toLowerCase())) : true))
      .slice(0, limit ?? transactions.length);
  }, [transactions, q, type, currency, limit]);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between">
        <div className="flex gap-2">
          <select className="select w-[140px]" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">All types</option>
            <option value="fiat">Fiat</option>
            <option value="crypto">Crypto</option>
          </select>
          <select className="select w-[140px]" value={currency} onChange={(e) => setCurrency(e.target.value)}>
            <option value="all">All currencies</option>
            {Array.from(new Set(transactions.map((t) => t.currency))).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <input className="input" placeholder="Search recipient or reference..." value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-muted/60 text-muted-foreground">
            <tr>
              <th className="text-left px-4 py-2 font-medium">Date</th>
              <th className="text-left px-4 py-2 font-medium">To</th>
              <th className="text-left px-4 py-2 font-medium">Type</th>
              <th className="text-left px-4 py-2 font-medium">Currency</th>
              <th className="text-right px-4 py-2 font-medium">Amount</th>
              <th className="text-right px-4 py-2 font-medium">Fee</th>
              <th className="text-left px-4 py-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-t">
                <td className="px-4 py-2">{new Date(t.createdAt).toLocaleString()}</td>
                <td className="px-4 py-2">{t.to}</td>
                <td className="px-4 py-2 capitalize">{t.kind}</td>
                <td className="px-4 py-2"><CurrencyIcon code={t.currency} /></td>
                <td className="px-4 py-2 text-right font-medium">{t.amount.toLocaleString(undefined, { maximumFractionDigits: 8 })}</td>
                <td className="px-4 py-2 text-right text-muted-foreground">{t.fee}</td>
                <td className="px-4 py-2">
                  {t.status === "completed" && <span className="badge badge-success">Completed</span>}
                  {t.status === "processing" && <span className="badge badge-info">Processing</span>}
                  {t.status === "failed" && <span className="badge bg-red-100 text-red-700 border-red-200">Failed</span>}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td className="px-4 py-8 text-center text-muted-foreground" colSpan={7}>No transactions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
