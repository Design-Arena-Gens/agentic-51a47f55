"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, Banknote, Bitcoin } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { CurrencyIcon } from "@/components/currency-icon";
import { TransactionsTable } from "@/components/transactions-table";

export default function DashboardPage() {
  const balances = useAppStore((s) => s.balances);
  const ex = useAppStore((s) => s.exchangeRates);
  const totalUsd = Object.entries(balances).reduce((acc, [c, v]) => acc + v * (ex[c as keyof typeof ex] ?? 1), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Welcome back</h1>
          <p className="text-muted-foreground">Manage fiat and crypto in one place.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/transfer"><Button className="gap-2"><ArrowRightLeft className="h-4 w-4"/> New transfer</Button></Link>
          <Link href="/recipients"><Button variant="secondary" className="gap-2"><Banknote className="h-4 w-4"/> Recipients</Button></Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Total balance (USD)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">${totalUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
          </CardContent>
        </Card>
        {(["USD","EUR","GBP","USDT","BTC","ETH"] as const).filter(c => balances[c] !== undefined).map((c) => (
          <Card key={c}>
            <CardHeader className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2"><CurrencyIcon code={c} /> {c}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-semibold">{balances[c].toLocaleString(undefined, { maximumFractionDigits: 8 })}</div>
              <div className="text-xs text-muted-foreground">? ${(balances[c] * ex[c]).toLocaleString(undefined, { maximumFractionDigits: 2 })} USD</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex items-center justify-between">
            <CardTitle>Recent activity</CardTitle>
            <Link href="/history" className="text-sm text-primary hover:underline">View all</Link>
          </CardHeader>
          <CardContent>
            <TransactionsTable limit={6} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Quick actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Link href="/transfer" className="btn btn-primary gap-2"><ArrowRightLeft className="h-4 w-4"/> Make a transfer</Link>
              <Link href="/transfer" className="btn btn-secondary gap-2"><Bitcoin className="h-4 w-4"/> Send crypto</Link>
              <Link href="/recipients" className="btn hover:bg-muted">Manage recipients</Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
