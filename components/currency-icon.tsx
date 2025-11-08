import { cn } from "@/lib/utils";

export function CurrencyIcon({ code, className }: { code: string; className?: string }) {
  const bg = {
    USD: "bg-emerald-100 text-emerald-700 border-emerald-200",
    EUR: "bg-blue-100 text-blue-700 border-blue-200",
    GBP: "bg-indigo-100 text-indigo-700 border-indigo-200",
    BTC: "bg-orange-100 text-orange-700 border-orange-200",
    ETH: "bg-purple-100 text-purple-700 border-purple-200",
    USDT: "bg-teal-100 text-teal-700 border-teal-200",
  } as Record<string, string>;
  return (
    <div className={cn("badge", bg[code] ?? "badge-muted", className)}>
      {code}
    </div>
  );
}
