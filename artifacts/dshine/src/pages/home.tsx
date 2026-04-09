import { useEffect, useState } from "react";
import { Layout } from "@/components/layout";
import { Link, useLocation } from "wouter";
import { useListPackages } from "@workspace/api-client-react";
import { ChevronRight, ShieldCheck, Sparkles, Timer, Check, CircleCheck, ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Wie lange dauert eine Fahrzeugaufbereitung?",
    answer: "Je nach Paket und Fahrzeugzustand dauert eine professionelle Aufbereitung zwischen 4 und 12 Stunden. Das Standard-Paket ist in der Regel an einem Tag abgeschlossen, während das Full House-Paket bis zu zwei Tage in Anspruch nehmen kann."
  },
  {
    question: "Was ist eine Keramikversiegelung?",
    answer: "Eine Keramikversiegelung ist eine flüssige Polymer-Beschichtung, die chemisch mit dem Fahrzeuglack verbindet. Sie bildet eine harte, transparente Schutzschicht, die jahrelangen Schutz vor UV-Strahlen, Schmutz, Wasser und leichten Kratzern bietet."
  },
  {
    question: "Muss ich mein Auto vor der Abgabe waschen?",
    answer: "Nein, das ist nicht notwendig. Eine gründliche Vorwäsche ist Bestandteil jedes unserer Pakete. Geben Sie Ihr Fahrzeug einfach in dem Zustand ab, in dem es sich befindet."
  },
  {
    question: "Wie pflege ich mein Auto nach einer Keramikversiegelung?",
    answer: "Nach der Versiegelung empfehlen wir die ersten 7 Tage auf Wäschen zu verzichten. Danach reicht regelmäßiges Waschen mit einem pH-neutralen Shampoo aus. Vermeiden Sie Bürstenwaschanlagen — eine Handwäsche oder kontaktlose Wäsche ist ideal."
  }
];

export default function Home() {
  const [, setLocation] = useLocation();
  const { data: packages, isLoading } = useListPackages();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
            alt="BMW wird professionell poliert" 
            className="w-full h-full object-cover opacity-45 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/80 text-xs font-medium uppercase tracking-widest mb-8">
            <Sparkles className="w-3 h-3 text-white" />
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
            <Link href="/buchen" className="h-14 px-10 inline-flex items-center justify-center bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-white/80 transition-colors">
              Jetzt Buchen <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
            <a href="#booking" className="h-14 px-10 inline-flex items-center justify-center bg-white/5 text-white text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-colors border border-white/10">
              Leistungen ansehen
            </a>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 border-y border-white/5 bg-black/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/5 text-white flex items-center justify-center border border-white/10">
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

      {/* Überlegener Schutz */}
      <section className="relative h-[55vh] flex items-center justify-center overflow-hidden">
        <img
          src="/images/ceramic-coating.png"
          alt="Keramikversiegelung Wasserperlen"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center max-w-2xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Überlegener Schutz</h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed">
            Unsere High-End Keramikversiegelungen bieten jahrelangen Schutz vor Umwelteinflüssen und erleichtern die Reinigung enorm.
          </p>
        </div>
      </section>

      {/* Handwerkskunst aus Leidenschaft */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
              <img
                src="/images/studio.png"
                alt="DShine Detailing Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-sm border border-white/10 px-5 py-3 rounded-lg">
                <div className="text-2xl font-bold text-white">10+</div>
                <div className="text-white/50 text-xs uppercase tracking-widest">Jahre Erfahrung</div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
                Handwerkskunst aus<br />Leidenschaft.
              </h2>
              <p className="text-white/60 text-base leading-relaxed mb-4">
                DShine wurde mit einer klaren Vision gegründet: Fahrzeugpflege auf höchstem Niveau. Wir betrachten jedes Auto nicht nur als Fortbewegungsmittel, sondern als Kunstwerk, das die bestmögliche Behandlung verdient.
              </p>
              <p className="text-white/60 text-base leading-relaxed mb-8">
                In unserem hochmodernen Studio in Deutschland kombinieren wir traditionelle Handwerkskunst mit innovativer Technologie, um unvergleichliche Ergebnisse zu erzielen.
              </p>
              <ul className="space-y-3">
                {[
                  "Über 10 Jahre Erfahrung in der High-End Aufbereitung",
                  "Ausschließlich Premium-Produkte und neueste Techniken",
                  "Strenge Qualitätskontrolle bei jedem Fahrzeug",
                  "Zertifizierter Partner für Keramikversiegelungen"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/80 text-sm">
                    <CircleCheck className="w-5 h-5 text-white shrink-0" />
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="booking" className="py-20 bg-[#0a0a0a]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Unsere Leistungen</h2>
            <p className="text-white/50 max-w-2xl mx-auto text-base">
              Wählen Sie das passende Paket für Ihr Fahrzeug. Jedes Paket wird mit höchster Präzision ausgeführt.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center"><div className="animate-spin w-8 h-8 border-2 border-white border-t-transparent rounded-full" /></div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {packages?.map((pkg) => (
                <div 
                  key={pkg.id} 
                  className={`relative flex flex-col rounded-lg p-8 transition-transform duration-300 hover:-translate-y-2 ${
                    pkg.highlight 
                      ? 'border-2 border-white bg-[#1a1a1a]' 
                      : 'border border-white/20 bg-[#1a1a1a]'
                  }`}
                >
                  {pkg.highlight && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-sm">
                      AM BELIEBTESTEN
                    </div>
                  )}
                  
                  <div className="mb-2">
                    <h3 className="text-xl font-bold uppercase text-white mb-2">{pkg.name}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-5">{pkg.description}</p>
                    <div className="text-4xl font-bold text-white mb-6">
                      {pkg.price}€
                    </div>
                  </div>

                  <div className="flex-1 mb-8">
                    <ul className="space-y-3">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                          <Check className="w-4 h-4 text-white shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button 
                    className={`w-full py-3 rounded text-sm font-medium transition-all ${
                      pkg.highlight 
                        ? 'bg-white text-black hover:bg-white/90' 
                        : 'bg-transparent text-white border border-white/40 hover:border-white hover:bg-white/5'
                    }`}
                    onClick={() => handleBook(pkg.id)}
                  >
                    Wählen
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Spezielle Anfrage */}
          <div className="mt-12 text-center">
            <p className="text-white/40 text-sm mb-4">Nichts Passendes dabei? Kein Problem.</p>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 px-8 py-3 border border-white/30 text-white text-sm font-medium rounded hover:bg-white/5 hover:border-white transition-all duration-200"
            >
              Spezielle Anfrage stellen
            </Link>
          </div>
        </div>
      </section>

      {/* Häufige Fragen */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Häufige Fragen</h2>
            <p className="text-white/50 text-base">Alles was Sie über unsere Aufbereitungsprozesse wissen müssen.</p>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/10 rounded-lg overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left text-white hover:bg-white/5 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm font-medium pr-4">{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 text-white/50 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-white/60 text-sm leading-relaxed border-t border-white/10 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image break */}
      <section className="h-[60vh] relative w-full border-y border-white/5 overflow-hidden group">
        <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-transparent transition-all duration-1000" />
        <img 
          src="/images/interior.png" 
          alt="Audi wird poliert" 
          className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100" 
        />
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
          <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter text-white opacity-50 group-hover:opacity-0 transition-opacity duration-700">Im Detail.</h2>
        </div>
      </section>
      
    </Layout>
  );
}
