import { Link } from "wouter";
import { ReactNode } from "react";
import { Lock } from "lucide-react";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground dark">
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#111111]">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold tracking-tight text-white">
              DShine<span className="text-white">.</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-normal text-white/80">
            <a href="/#booking" className="hover:text-white transition-colors">Leistungen</a>
            <Link href="/buchen" className="hover:text-white transition-colors">Buchen</Link>
            <Link href="/kontakt" className="hover:text-white transition-colors">Kontakt</Link>
          </nav>

          <div className="w-24 hidden md:block" />
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-white/10 bg-[#111111] py-10 mt-16">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-base font-bold tracking-tight text-white">
              DShine.
            </span>
            <p className="text-white/40 text-sm">Premium Car Detailing & Polishing</p>
            <p className="text-white/40 text-sm">Inhaber: Selman Delic</p>
          </div>
          
          <div className="flex gap-6 text-sm text-white/40">
            <Link href="/kontakt" className="hover:text-white transition-colors">Kontakt</Link>
            <Link href="/buchen" className="hover:text-white transition-colors">Buchen</Link>
            <Link href="/admin" className="hover:text-white transition-colors flex items-center gap-1">
              <Lock className="w-3 h-3" /> Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
