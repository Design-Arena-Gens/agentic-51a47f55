import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Wallet, ArrowRightLeft, Users, Clock, Settings } from "lucide-react";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Aperture PSP | Transfer Fiat & Crypto",
  description: "Unified payments UI for fiat and cryptocurrency transfers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}> 
      <body>
        <header className="border-b bg-white/60 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
          <div className="container-tight flex h-14 items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <div className="h-7 w-7 rounded-md bg-primary text-primary-foreground grid place-items-center">
                <Wallet className="h-4 w-4" />
              </div>
              <span>Aperture PSP</span>
            </Link>
            <nav className="hidden md:flex items-center gap-1 text-sm">
              <Link href="/" className="px-3 py-2 rounded-md hover:bg-muted">Dashboard</Link>
              <Link href="/transfer" className="px-3 py-2 rounded-md hover:bg-muted flex items-center gap-2"><ArrowRightLeft className="h-4 w-4"/>Transfer</Link>
              <Link href="/recipients" className="px-3 py-2 rounded-md hover:bg-muted flex items-center gap-2"><Users className="h-4 w-4"/>Recipients</Link>
              <Link href="/history" className="px-3 py-2 rounded-md hover:bg-muted flex items-center gap-2"><Clock className="h-4 w-4"/>History</Link>
            </nav>
            <div className="flex items-center gap-2">
              <Link href="/settings" className="px-2 py-2 rounded-md hover:bg-muted">
                <Settings className="h-5 w-5" />
              </Link>
              <div className="hidden sm:flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-primary/10 grid place-items-center text-primary font-bold">A</div>
              </div>
            </div>
          </div>
        </header>
        <main className="container-tight py-6">
          {children}
        </main>
        <footer className="border-t py-6 text-sm text-muted-foreground">
          <div className="container-tight flex justify-between">
            <span>? {new Date().getFullYear()} Aperture PSP</span>
            <div className="flex gap-4">
              <Link href="#">Terms</Link>
              <Link href="#">Privacy</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
