import { useEffect } from "react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { useListPackages } from "@workspace/api-client-react";
import { ChevronRight, ShieldCheck, Sparkles, Timer, Check } from "lucide-react";

export default function Home() {
  const [, setLocation] = useLocation();
  const { data: packages, isLoading } = useListPackages();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, []);

  const handleBook = (id: number) => {
    setLocation(`/buchen?package=${id}`);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-black pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/hero-car.png" 
            alt="Black sports car" 
            className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-medium uppercase tracking-widest mb-8">
            <Sparkles className="w-3 h-3 text-primary" />
            <span>Premium Detailing Studio</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-bold tracking-tighter uppercase text-white mb-8 leading-[0.9]">
            Absolute <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/30">Perfektion.</span>
          </h1>
          
          <p className="max-w-xl text-lg md:text-xl text-white/50 mb-12 font-light">
            Wir bringen Ihr Fahrzeug zurück in den Showroom-Zustand. Kompromisslose Qualität, tiefer Glanz und perfekter Schutz.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/buchen" className="h-14 px-10 inline-flex items-center justify-center bg-primary text-white text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
              Jetzt Buchen <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
            <a href="#booking" className="h-14 px-10 inline-flex items-center justify-center bg-white/5 text-white text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-colors border border-white/10">
              Pakete ansehen
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 border-y border-white/5 bg-black/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <Sparkles className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-3">Tiefer Glanz</h3>
                <p className="text-white/50 text-sm leading-relaxed">Mehrstufige Politur für unvergleichliche Tiefe und Reflexion im Lack.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/5 text-white flex items-center justify-center border border-white/10">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-3">Maximaler Schutz</h3>
                <p className="text-white/50 text-sm leading-relaxed">Hochwertige Keramik- und Nano-Versiegelungen für langanhaltenden Schutz.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/5 text-white flex items-center justify-center border border-white/10">
                <Timer className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-3">Präzision</h3>
                <p className="text-white/50 text-sm leading-relaxed">Jedes Detail wird mit größter Sorgfalt und kompromissloser Hingabe bearbeitet.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="booking" className="py-32 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-6">Unsere <span className="text-primary">Pakete</span></h2>
            <p className="text-white/50 max-w-2xl mx-auto font-light text-lg">Wählen Sie das passende Pflegepaket für Ihr Fahrzeug. Vom Basis-Setup bis zur ultimativen Keramik-Behandlung.</p>
          </div>

          {isLoading ? (
            <div className="flex justify-center"><div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {packages?.map((pkg) => (
                <div 
                  key={pkg.id} 
                  className={`relative flex flex-col bg-card border ${pkg.highlight ? 'border-primary shadow-[0_0_30px_rgba(255,51,51,0.1)]' : 'border-white/10'} p-10 transition-all hover:-translate-y-2 duration-500`}
                >
                  {pkg.highlight && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1">
                      Most Popular
                    </div>
                  )}
                  
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold uppercase tracking-widest mb-4">{pkg.name}</h3>
                    <div className="flex items-baseline gap-1 mb-6">
                      <span className="text-5xl font-light tracking-tighter">{pkg.price}</span>
                      <span className="text-white/50 text-xl">€</span>
                    </div>
                    <p className="text-sm text-white/50 min-h-[48px] leading-relaxed">{pkg.description}</p>
                  </div>

                  <div className="flex-1 mb-10">
                    <ul className="space-y-4">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-4 text-sm text-white/80">
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="leading-snug">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    className={`w-full h-14 rounded-none uppercase tracking-widest text-xs font-bold transition-all ${pkg.highlight ? 'bg-primary text-white hover:bg-primary/80' : 'bg-white/5 text-white border border-white/10 hover:bg-white hover:text-black'}`}
                    onClick={() => handleBook(pkg.id)}
                  >
                    Jetzt Buchen
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      
      {/* Image break */}
      <section className="h-[60vh] relative w-full border-y border-white/5 overflow-hidden group">
        <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-all duration-1000" />
        <img 
          src="/images/interior.png" 
          alt="Interior detailing" 
          className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100" 
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-white opacity-50 group-hover:opacity-0 transition-opacity duration-700">Im Detail.</h2>
        </div>
      </section>
      
    </Layout>
  );
}
