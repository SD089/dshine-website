import { Link } from "wouter";
import { ReactNode, useState } from "react";
import { Lock, Phone, Mail, Menu, X } from "lucide-react";

export function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground dark">
      {/* Top bar – desktop only */}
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
        <div className="container mx-auto px-5 flex items-center justify-between" style={{ height: '64px' }}>
          <Link href="/" className="flex items-center group" onClick={() => setMenuOpen(false)}>
            <span className="text-[20px] font-black tracking-[-0.04em] text-white group-hover:text-white/80 transition-colors">
              DSHINE<span className="text-white/40">.</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="/#booking" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors tracking-wide">Leistungen</a>
            <Link href="/buchen" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors tracking-wide">Buchen</Link>
            <Link href="/kontakt" className="text-[13px] font-medium text-white/60 hover:text-white transition-colors tracking-wide">Kontakt</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/buchen" className="hidden md:inline-flex items-center gap-2 h-9 px-5 bg-white text-black text-[13px] font-semibold tracking-wide hover:bg-white/90 transition-colors rounded-sm">
              Termin vereinbaren
            </Link>
            {/* Mobile burger */}
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 text-white/70 hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menü"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-white/8 bg-[#0a0a0a]">
            <div className="container mx-auto px-5 py-4 flex flex-col gap-1">
              <a href="/#booking" onClick={() => setMenuOpen(false)} className="py-3 text-sm font-medium text-white/70 hover:text-white border-b border-white/6 transition-colors">
                Leistungen
              </a>
              <Link href="/buchen" onClick={() => setMenuOpen(false)} className="py-3 text-sm font-medium text-white/70 hover:text-white border-b border-white/6 transition-colors">
                Buchen
              </Link>
              <Link href="/kontakt" onClick={() => setMenuOpen(false)} className="py-3 text-sm font-medium text-white/70 hover:text-white border-b border-white/6 transition-colors">
                Kontakt
              </Link>
              <div className="pt-3 flex flex-col gap-3">
                <a href="tel:+4915112345678" className="flex items-center gap-2 text-sm text-white/40">
                  <Phone className="w-3.5 h-3.5" /> +49 151 1234567
                </a>
                <a href="mailto:info@dshine.de" className="flex items-center gap-2 text-sm text-white/40">
                  <Mail className="w-3.5 h-3.5" /> info@dshine.de
                </a>
              </div>
              <Link
                href="/buchen"
                onClick={() => setMenuOpen(false)}
                className="mt-4 w-full flex items-center justify-center h-11 bg-white text-black text-sm font-semibold rounded-sm"
              >
                Termin vereinbaren
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-[#070707] border-t border-white/8">
        <div className="container mx-auto px-5 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pb-10 md:pb-12 border-b border-white/8">
            <div>
              <div className="text-[20px] font-black tracking-[-0.04em] text-white mb-3">
                DSHINE<span className="text-white/40">.</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                Premium Autoaufbereitung und Fahrzeugpolitur auf höchstem Niveau.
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
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/25">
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
