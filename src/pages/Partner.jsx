import {
  ArrowUpRight,
  Handshake,
  Scaling,
  BarChart3,
  Crosshair,
  Compass,
  UserPlus,
  GraduationCap,
  Users2,
  BadgeCheck,
  FileBarChart,
  Wifi,
  Zap,
  ShieldCheck,
  MapPin,
  Megaphone,
  PackageSearch,
  Quote,
  Star,
} from "lucide-react";
import {
  Container,
  Section,
  Button,
  Card,
  IconBox,
  Reveal,
  Stagger,
  StaggerItem,
  SectionHeading,
} from "../components/ui.jsx";
import { PageHero, CTASection } from "../components/sections.jsx";

const whyUs = [
  { icon: <Handshake className="h-6 w-6" />, title: "Persönlicher Kundenkontakt", text: "Direkte Gespräche auf Augenhöhe – dort, wo Ihre Kunden sind." },
  { icon: <Scaling className="h-6 w-6" />, title: "Skalierbare Vertriebsteams", text: "Wir wachsen flexibel mit Ihren Zielen und Kampagnen." },
  { icon: <BarChart3 className="h-6 w-6" />, title: "Transparente Ergebnisse", text: "Nachvollziehbares Reporting und klare Kennzahlen." },
  { icon: <Crosshair className="h-6 w-6" />, title: "Direkter Zugang zur Zielgruppe", text: "Wir erreichen die richtigen Menschen am richtigen Ort." },
];

const services = [
  { icon: <Compass className="h-6 w-6" />, title: "Vertriebsstrategie" },
  { icon: <UserPlus className="h-6 w-6" />, title: "Recruiting" },
  { icon: <GraduationCap className="h-6 w-6" />, title: "Schulung" },
  { icon: <Users2 className="h-6 w-6" />, title: "Teamführung" },
  { icon: <BadgeCheck className="h-6 w-6" />, title: "Qualitätsmanagement" },
  { icon: <FileBarChart className="h-6 w-6" />, title: "Reporting" },
];

const branches = [
  { icon: <Wifi className="h-6 w-6" />, label: "Glasfaser & Telekommunikation" },
  { icon: <Zap className="h-6 w-6" />, label: "Energie" },
  { icon: <ShieldCheck className="h-6 w-6" />, label: "Versicherungen" },
  { icon: <MapPin className="h-6 w-6" />, label: "Lokale Anbieter" },
  { icon: <Megaphone className="h-6 w-6" />, label: "Regionale Kampagnen" },
  { icon: <PackageSearch className="h-6 w-6" />, label: "Erklärungsbedürftige Produkte" },
];

const process = [
  { title: "Erstgespräch", text: "Wir lernen Ihr Unternehmen und Ihre Ziele kennen." },
  { title: "Zielanalyse", text: "Gemeinsame Definition von KPIs und Zielgruppen." },
  { title: "Kampagnenplanung", text: "Strategie, Gebiete und Timing werden festgelegt." },
  { title: "Team-Rollout", text: "Geschulte Teams starten strukturiert vor Ort." },
  { title: "Performance-Auswertung", text: "Transparentes Reporting und laufende Optimierung." },
];

const testimonials = [
  {
    quote:
      "Die Zusammenarbeit war von Anfang an strukturiert und transparent. Die Ergebnisse haben unsere Erwartungen übertroffen.",
    name: "Projektleiter",
    role: "Telekommunikation",
  },
  {
    quote:
      "Professionelle Teams, klare Prozesse und ehrliche Kommunikation. Genau so stellt man sich einen Vertriebspartner vor.",
    name: "Marketingleitung",
    role: "Energieversorger",
  },
  {
    quote:
      "Endlich messbare Ergebnisse im Direktvertrieb. Das Reporting gibt uns volle Kontrolle über die Kampagne.",
    name: "Geschäftsführung",
    role: "Regionaler Anbieter",
  },
];

export default function Partner() {
  return (
    <>
      <PageHero
        badge="Für Unternehmen"
        title="Starke Vertriebspartner für"
        highlight="messbares Wachstum."
        subtitle="Wir unterstützen Unternehmen dabei, Produkte und Dienstleistungen durch persönlichen Direktvertrieb erfolgreich an den Kunden zu bringen."
      >
        <Button to="/partner#kontakt" as="a" href="#kontakt" variant="primary" size="lg">
          Partnerschaft anfragen
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Button>
      </PageHero>

      {/* Warum mit uns */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Warum mit uns?"
            title="Vertrieb, auf den Sie sich verlassen können"
            intro="Vier Gründe, warum Unternehmen langfristig mit uns zusammenarbeiten."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2">
            {whyUs.map((c) => (
              <StaggerItem key={c.title}>
                <Card className="h-full">
                  <IconBox>{c.icon}</IconBox>
                  <h3 className="mt-6 text-xl font-bold">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{c.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Unsere Leistungen */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            center
            eyebrow="Unsere Leistungen"
            title="Alles aus einer Hand"
            intro="Von der Strategie bis zum Reporting begleiten wir den gesamten Vertriebsprozess."
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.title}>
                <div className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                  <IconBox className="transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    {s.icon}
                  </IconBox>
                  <span className="text-lg font-semibold">{s.title}</span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Branchen */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Branchen"
            title="Wo wir Wirkung erzielen"
            intro="Besonders stark in Märkten mit erklärungsbedürftigen Produkten und persönlicher Beratung."
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {branches.map((b) => (
              <StaggerItem key={b.label}>
                <Card className="h-full">
                  <div className="flex items-center gap-4">
                    <IconBox>{b.icon}</IconBox>
                    <h3 className="text-lg font-bold leading-tight">{b.label}</h3>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* So läuft die Zusammenarbeit ab */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            center
            eyebrow="Ablauf"
            title="So läuft die Zusammenarbeit ab"
            intro="Ein klarer 5-Schritte-Prozess für eine erfolgreiche Partnerschaft."
          />
          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-line lg:block" />
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {process.map((p, i) => (
                <StaggerItem key={p.title}>
                  <div className="relative h-full">
                    <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-ink font-display text-xl font-extrabold text-white shadow-soft">
                      {i + 1}
                    </div>
                    <div className="mt-5 rounded-3xl border border-line bg-surface p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                      <h3 className="text-lg font-bold">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>

      {/* Testimonials */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Vertrauen"
            title="Was Partner über uns sagen"
            intro="Auszüge aus Rückmeldungen unserer Auftraggeber (Platzhalter)."
          />
          <Stagger className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <StaggerItem key={t.role}>
                <Card className="flex h-full flex-col">
                  <Quote className="h-9 w-9 text-brand-200" />
                  <p className="mt-4 flex-1 text-lg leading-relaxed text-ink-soft">
                    „{t.quote}"
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 font-display font-bold text-brand-600">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold leading-tight">{t.name}</p>
                      <p className="text-sm text-muted">{t.role}</p>
                    </div>
                    <div className="ml-auto flex gap-0.5 text-brand-500">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      <div id="kontakt">
        <CTASection
          badge="Kontakt"
          title="Sie suchen einen starken Vertriebspartner?"
          subtitle="Lassen Sie uns gemeinsam herausfinden, wie wir Ihr Wachstum beschleunigen."
          primary={{ to: "/bewerben", label: "Jetzt Kontakt aufnehmen" }}
          secondary={{ to: "/ueber-uns", label: "Mehr über uns" }}
        />
      </div>
    </>
  );
}
