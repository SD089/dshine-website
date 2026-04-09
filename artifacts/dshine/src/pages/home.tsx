import { useEffect, useState } from "react";
import { Layout } from "@/components/layout";
import { Link, useLocation } from "wouter";
import { useListPackages } from "@workspace/api-client-react";
import { ArrowRight, Check, CircleCheck, ChevronDown, Shield, Zap, Award } from "lucide-react";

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
    answer: "Nach der Versiegelung empfehlen wir die ersten 7 Tage auf Wäschen zu verzichten. Danach reicht regelmäßiges Waschen mit einem pH-neutralen Shampoo aus. Bürstenwaschanlagen sollten dauerhaft vermieden werden."
  }
];

const stats = [
  { value: "500+", label: "Fahrzeuge aufbereitet" },
  { value: "10+", label: "Jahre Erfahrung" },
  { value: "100%", label: "Zufriedenheitsgarantie" },
  { value: "3", label: "Premium-Pakete" },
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

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-black">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-car.png"
            alt="Professionelle Autoaufbereitung"
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 pb-20 pt-40">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 mb-8 px-3 py-1.5 border border-white/20 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              <span className="text-xs font-medium text-white/70 tracking-[0.15em] uppercase">Premium Detailing Studio · Deutschland</span>
            </div>

            <h1 className="text-[clamp(3rem,8vw,7rem)] font-black text-white leading-[0.92] tracking-[-0.03em] mb-8">
              Ihr Fahrzeug.<br />
              <span className="text-white/30">Unser Handwerk.</span>
            </h1>

            <p className="text-white/55 text-lg md:text-xl font-light max-w-2xl leading-relaxed mb-10">
              Wir bringen Ihr Fahrzeug auf Showroom-Niveau — mit professioneller Politur, 
              Tiefenreinigung und langlebiger Keramikversiegelung.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/buchen" className="inline-flex items-center gap-2.5 h-12 px-7 bg-white text-black text-sm font-semibold tracking-wide hover:bg-white/90 transition-all rounded-sm group">
                Termin vereinbaren
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a href="#booking" className="inline-flex items-center gap-2 h-12 px-7 border border-white/25 text-white text-sm font-medium tracking-wide hover:border-white/50 hover:bg-white/5 transition-all rounded-sm">
                Pakete ansehen
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative z-10 border-t border-white/10 bg-black/60 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {stats.map((s, i) => (
                <div key={i} className="py-6 px-8 text-center">
                  <div className="text-2xl md:text-3xl font-black text-white tracking-tight">{s.value}</div>
                  <div className="text-xs text-white/40 mt-1 tracking-wide uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY DSHINE ── */}
      <section className="py-28 bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/8 border border-white/8 rounded-xl overflow-hidden">
            {[
              {
                icon: <Zap className="w-6 h-6" />,
                title: "Tiefer Glanz",
                text: "Mehrstufige Politur mit professionellen Maschinen für unvergleichliche Lacktiefe und brillante Reflexion."
              },
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Maximaler Schutz",
                text: "High-End Keramik- und Nano-Versiegelungen schützen Ihren Lack jahrelang vor Umwelteinflüssen."
              },
              {
                icon: <Award className="w-6 h-6" />,
                title: "Kompromisslose Qualität",
                text: "Jedes Fahrzeug wird mit derselben Sorgfalt behandelt — ob Alltagsauto oder Sportwagen."
              }
            ].map((item, i) => (
              <div key={i} className="bg-[#0d0d0d] p-10 flex flex-col gap-5">
                <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/70">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERAMIC COATING VISUAL ── */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="/images/ceramic-coating.png"
          alt="Keramikversiegelung Wasserperlen"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-4">Keramikversiegelung</p>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
              Überlegener Schutz — <br />jahrelang.
            </h2>
            <p className="text-white/60 text-sm leading-relaxed">
              Unsere High-End Keramikversiegelungen bieten jahrelangen Schutz vor Umwelteinflüssen und erleichtern die Reinigung erheblich.
            </p>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="py-28 bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            <div className="relative">
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <img
                  src="/images/studio.png"
                  alt="DShine Detailing Studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-6 left-6 bg-black/85 backdrop-blur-sm border border-white/10 px-6 py-4 rounded-lg">
                <div className="text-3xl font-black text-white">10+</div>
                <div className="text-white/45 text-xs font-medium uppercase tracking-[0.1em] mt-0.5">Jahre Erfahrung</div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/35 mb-5">Über uns</p>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-6">
                Handwerkskunst<br />aus Leidenschaft.
              </h2>
              <p className="text-white/55 text-base leading-relaxed mb-4">
                DShine wurde mit einer klaren Vision gegründet: Fahrzeugpflege auf höchstem Niveau. Wir betrachten jedes Auto als Kunstwerk, das die bestmögliche Behandlung verdient.
              </p>
              <p className="text-white/55 text-base leading-relaxed mb-10">
                In unserem hochmodernen Studio kombinieren wir traditionelles Handwerk mit modernster Technologie — für Ergebnisse, die begeistern.
              </p>
              <ul className="space-y-3.5">
                {[
                  "Über 10 Jahre Erfahrung in der High-End Aufbereitung",
                  "Ausschließlich Premium-Produkte und neueste Techniken",
                  "Strenge Qualitätskontrolle bei jedem Fahrzeug",
                  "Zertifizierter Partner für Keramikversiegelungen"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/75 text-sm">
                    <CircleCheck className="w-4 h-4 text-white/50 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section id="booking" className="py-28 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/35 mb-5">Unsere Pakete</p>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-5">Unsere Leistungen</h2>
            <p className="text-white/50 text-base leading-relaxed">
              Wählen Sie das passende Paket für Ihr Fahrzeug. Jedes Paket wird mit höchster Präzision und Sorgfalt ausgeführt.
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="animate-spin w-7 h-7 border-2 border-white/30 border-t-white rounded-full" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
              {packages?.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`relative flex flex-col rounded-xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/50 ${
                    pkg.highlight
                      ? 'border-2 border-white bg-[#141414]'
                      : 'border border-white/12 bg-[#0f0f0f] hover:border-white/25'
                  }`}
                >
                  {pkg.highlight && (
                    <div className="absolute -top-[13px] left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold uppercase tracking-[0.15em] px-4 py-1 rounded-full whitespace-nowrap">
                      Am beliebtesten
                    </div>
                  )}

                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-white/35 mb-2">{pkg.highlight ? 'Empfohlen' : 'Paket'}</p>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-3">{pkg.name}</h3>
                    <p className="text-white/45 text-sm leading-relaxed mb-5">{pkg.description}</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-white">{pkg.price}</span>
                      <span className="text-white/40 text-lg font-light">€</span>
                    </div>
                  </div>

                  <div className="flex-1 mb-8">
                    <div className="h-px bg-white/8 mb-6" />
                    <ul className="space-y-3">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-white/65">
                          <Check className="w-3.5 h-3.5 text-white/50 shrink-0 mt-0.5" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleBook(pkg.id)}
                    className={`w-full py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-all ${
                      pkg.highlight
                        ? 'bg-white text-black hover:bg-white/90'
                        : 'bg-white/6 text-white border border-white/15 hover:bg-white/10 hover:border-white/30'
                    }`}
                  >
                    Paket wählen
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <p className="text-white/35 text-sm mb-4">Ihr Fahrzeug braucht etwas Individuelles?</p>
            <Link href="/kontakt" className="inline-flex items-center gap-2 text-sm text-white/60 border border-white/15 rounded-lg px-6 py-2.5 hover:border-white/35 hover:text-white/90 hover:bg-white/4 transition-all">
              Individuelle Anfrage stellen <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-28 bg-[#080808]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/35 mb-5">Support</p>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Häufige Fragen</h2>
              <p className="text-white/45 text-base">Alles was Sie über unsere Aufbereitungsprozesse wissen müssen.</p>
            </div>

            <div className="divide-y divide-white/8 border border-white/8 rounded-xl overflow-hidden">
              {faqs.map((faq, i) => (
                <div key={i}>
                  <button
                    className="w-full flex items-center justify-between px-7 py-5 text-left hover:bg-white/3 transition-colors"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="text-sm font-medium text-white/85 pr-6">{faq.question}</span>
                    <ChevronDown className={`w-4 h-4 shrink-0 text-white/30 transition-transform duration-200 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-7 pb-6 text-white/50 text-sm leading-relaxed border-t border-white/6 pt-5 bg-white/2">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING IMAGE ── */}
      <section className="relative h-[60vh] overflow-hidden group">
        <div className="absolute inset-0 bg-black/50 z-10 group-hover:bg-black/20 transition-all duration-1000" />
        <img
          src="/images/interior.png"
          alt="Fahrzeug im Detail"
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-1000"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center pointer-events-none">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-[-0.02em] text-white/40 group-hover:text-white/0 transition-all duration-700">Im Detail.</h2>
          <p className="text-white/0 group-hover:text-white/70 transition-all duration-700 delay-100 text-sm mt-3 tracking-wide">Jede Kurve. Jeder Spalt. Jede Oberfläche.</p>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-black mb-5 leading-tight">
            Bereit für den Unterschied?
          </h2>
          <p className="text-black/55 text-base max-w-xl mx-auto mb-10">
            Vereinbaren Sie jetzt Ihren Termin und erleben Sie, was professionelle Aufbereitung wirklich bedeutet.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/buchen" className="inline-flex items-center gap-2 h-12 px-8 bg-black text-white text-sm font-semibold tracking-wide hover:bg-black/85 transition-all rounded-sm group">
              Jetzt Termin buchen <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link href="/kontakt" className="inline-flex items-center h-12 px-8 border border-black/20 text-black text-sm font-medium tracking-wide hover:border-black/50 hover:bg-black/5 transition-all rounded-sm">
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      </section>

    </Layout>
  );
}
