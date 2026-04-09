import { Link } from "wouter";
import { ReactNode } from "react";
import { Lock, Phone, Mail } from "lucide-react";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground dark">
      {/* Top bar */}
      <div className="hidden md:flex w-full bg-[#080808] border-b border-white/5 text-white/40 text-xs">
        <div className="container mx-auto px-6 h-9 flex items-center justify-between">
          <span className="tracking-wide">Premium Autoaufbereitung · Inhaber: Selman Delic</span>
          <div className="flex items-center gap-6">
            <a href="tel:+4915112345678" className="flex items-center gap-1.5 hover:text-white/70 transition-colors">
              <Phone className="w-3 h-3" /> +49 151 1234567
            </a>
            <a href="mailto:info@dshine.de" className="flex items-center gap-1.5 hover:text-white/70 transition-colors">
              <Mail className="w-3 h-3" /> info@dshine.de
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-white/8 bg-[#0a0a0a]/95 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-18 flex items-center justify-between" style={{height: '72px'}}>
          <Link href="/" className="flex items-center group">
            <span className="text-[22px] font-black tracking-[-0.04em] text-white group-hover:text-white/80 transition-colors">
              DSHINE<span className="text-white/40">.</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="/#booking" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors tracking-wide">Leistungen</a>
            <Link href="/buchen" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors tracking-wide">Buchen</Link>
            <Link href="/kontakt" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors tracking-wide">Kontakt</Link>
          </nav>

          <Link href="/buchen" className="hidden md:inline-flex items-center gap-2 h-10 px-6 bg-white text-black text-[13px] font-semibold tracking-wide hover:bg-white/90 transition-colors rounded-sm">
            Termin vereinbaren
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-[#070707] border-t border-white/8">
        <div className="container mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/8">
            <div>
              <div className="text-[20px] font-black tracking-[-0.04em] text-white mb-3">
                DSHINE<span className="text-white/40">.</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Premium Autoaufbereitung und Fahrzeugpolitur auf höchstem Niveau. Showroom-Qualität für Ihr Fahrzeug.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white/30 mb-4">Navigation</h4>
              <div className="flex flex-col gap-3">
                <a href="/#booking" className="text-sm text-white/50 hover:text-white transition-colors">Leistungen</a>
                <Link href="/buchen" className="text-sm text-white/50 hover:text-white transition-colors">Termin buchen</Link>
                <Link href="/kontakt" className="text-sm text-white/50 hover:text-white transition-colors">Kontakt</Link>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-white/30 mb-4">Kontakt</h4>
              <div className="flex flex-col gap-3 text-sm text-white/50">
                <a href="tel:+4915112345678" className="hover:text-white transition-colors">+49 151 1234567</a>
                <a href="mailto:info@dshine.de" className="hover:text-white transition-colors">info@dshine.de</a>
                <span>Deutschland</span>
              </div>
            </div>
          </div>
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/25">
            <span>© 2025 DShine. Inhaber: Selman Delic. Alle Rechte vorbehalten.</span>
            <Link href="/admin" className="flex items-center gap-1.5 hover:text-white/50 transition-colors">
              <Lock className="w-3 h-3" /> Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
