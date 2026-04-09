import { Link } from "wouter";
import { ReactNode } from "react";
import { Lock } from "lucide-react";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground dark">
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl font-bold tracking-tighter uppercase">
              D<span className="text-primary">Shine</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide uppercase">
            <Link href="/" className="hover:text-primary transition-colors">Startseite</Link>
            <Link href="/buchen" className="hover:text-primary transition-colors">Buchen</Link>
            <Link href="/kontakt" className="hover:text-primary transition-colors">Kontakt</Link>
          </nav>
          
          <div className="flex items-center gap-4">
            <Link href="/buchen" className="hidden md:inline-flex h-10 items-center justify-center bg-white text-black px-6 text-sm font-medium uppercase tracking-wide transition-colors hover:bg-primary hover:text-white">
              Jetzt Buchen
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-white/5 bg-black py-12 mt-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xl font-bold tracking-tighter uppercase">
              D<span className="text-primary">Shine</span>
            </span>
            <p className="text-muted-foreground text-sm">
              Premium Car Detailing & Polishing
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Inhaber: Selman Delic
            </p>
          </div>
          
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/kontakt" className="hover:text-white transition-colors">Kontakt</Link>
            <Link href="/buchen" className="hover:text-white transition-colors">Buchen</Link>
            <Link href="/admin" className="hover:text-white transition-colors flex items-center gap-1 group">
              <Lock className="w-3 h-3 group-hover:text-primary transition-colors" /> Admin
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
