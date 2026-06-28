import {
  Trophy,
  Users,
  Handshake,
  ShieldCheck,
  Sprout,
  Workflow,
  GraduationCap,
  Shirt,
  BadgeCheck,
  Target,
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
  Badge,
} from "../components/ui.jsx";
import { PageHero, CTASection } from "../components/sections.jsx";
import { Dots, Ring } from "../components/Doodles.jsx";

const values = [
  { icon: <ShieldCheck className="h-6 w-6" />, title: "Ehrlichkeit", text: "Klare, transparente Kommunikation – nach innen und außen." },
  { icon: <Trophy className="h-6 w-6" />, title: "Leistung", text: "Wir setzen uns hohe Ziele und liefern messbare Ergebnisse." },
  { icon: <Users className="h-6 w-6" />, title: "Teamgeist", text: "Gemeinsam erreichen wir mehr als allein." },
  { icon: <Handshake className="h-6 w-6" />, title: "Respekt", text: "Auf Augenhöhe – mit Kunden, Partnern und im Team." },
  { icon: <BadgeCheck className="h-6 w-6" />, title: "Verantwortung", text: "Wir stehen für das, was wir tun." },
  { icon: <Sprout className="h-6 w-6" />, title: "Wachstum", text: "Persönliche und gemeinsame Weiterentwicklung." },
];

const distinctions = [
  { icon: <Workflow className="h-6 w-6" />, title: "Klare Prozesse", text: "Strukturierte Abläufe von der Planung bis zur Auswertung." },
  { icon: <GraduationCap className="h-6 w-6" />, title: "Moderne Schulungen", text: "Praxisnahe Trainings auf aktuellem Niveau." },
  { icon: <Shirt className="h-6 w-6" />, title: "Sauberes Auftreten", text: "Professionell und seriös bei jedem Kundenkontakt." },
  { icon: <Target className="h-6 w-6" />, title: "Qualitätsorientierter Vertrieb", text: "Qualität vor Masse – nachhaltig und fair." },
];

const team = [
  {
    role: "Geschäftsführung",
    text: "Strategie, Vision und Verantwortung für nachhaltiges Wachstum.",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
  },
  {
    role: "Teamleitung",
    text: "Führung, Coaching und tägliche Begleitung der Vertriebsteams.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    role: "Recruiting",
    text: "Wir finden und entwickeln die Talente von morgen.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
];

const timeline = [
  { year: "Start", title: "Die Gründung", text: "Mit der Überzeugung, dass Vertrieb persönlich und ehrlich sein muss." },
  { year: "Aufbau", title: "Erste Teams", text: "Wir bauen geschulte Vertriebsteams mit klaren Standards auf." },
  { year: "Wachstum", title: "Neue Branchen", text: "Erweiterung auf Telekommunikation, Energie und Versicherungen." },
  { year: "Heute", title: "Skalierung", text: "12+ aktive Teams und stetig wachsende Partnerschaften." },
];

export default function About() {
  return (
    <>
      <PageHero
        badge="Über uns"
        title="Vertrieb mit Struktur, Persönlichkeit und"
        highlight="Anspruch."
        subtitle="Wir stehen für modernen Door2Door Vertrieb, der professionell, transparent und menschlich funktioniert."
      />

      {/* Unsere Mission */}
      <Section>
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-ink px-7 py-14 text-white shadow-card sm:px-14 sm:py-20">
              <div className="pointer-events-none absolute inset-0 -z-0 opacity-[0.15]">
                <Ring className="absolute -right-8 -top-8 h-48 w-48 text-brand-400 animate-spin-slow" />
                <Dots className="absolute bottom-6 left-8 h-24 w-24 text-brand-300" />
              </div>
              <div className="relative max-w-3xl">
                <Badge className="bg-white/10 text-white ring-white/15">
                  Unsere Mission
                </Badge>
                <p className="mt-6 font-display text-2xl font-bold leading-snug sm:text-3xl md:text-[2.4rem]">
                  Wir möchten Direktvertrieb neu denken: professioneller,
                  moderner und nachhaltiger – für Unternehmen, Kunden und
                  Mitarbeiter.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Unsere Werte */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Unsere Werte"
            title="Wofür wir stehen"
            intro="Sechs Werte, die unsere tägliche Arbeit und unser Miteinander prägen."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <StaggerItem key={v.title}>
                <Card className="h-full">
                  <IconBox>{v.icon}</IconBox>
                  <h3 className="mt-6 text-xl font-bold">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{v.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Was uns ausmacht */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            center
            eyebrow="Was uns ausmacht"
            title="Unser Qualitätsversprechen"
            intro="Vier Dinge, die unsere Arbeit von klassischem Direktvertrieb abheben."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {distinctions.map((d) => (
              <StaggerItem key={d.title}>
                <Card className="h-full">
                  <IconBox>{d.icon}</IconBox>
                  <h3 className="mt-6 text-lg font-bold">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Unser Team */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Unser Team"
            title="Die Menschen hinter D2D"
            intro="Erfahrung, Leidenschaft und ein gemeinsamer Anspruch an Qualität."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <StaggerItem key={m.role}>
                <div className="group overflow-hidden rounded-3xl border border-line bg-surface shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <div className="relative overflow-hidden">
                    <img
                      src={m.img}
                      alt={m.role}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-ink shadow-soft backdrop-blur">
                      {m.role}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-muted">{m.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Unser Weg */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            center
            eyebrow="Unser Weg"
            title="Vom Start bis heute"
            intro="Ein kurzer Blick auf unsere Entwicklung und unser Wachstum."
          />
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute bottom-0 left-[27px] top-2 w-px bg-line sm:left-1/2 sm:-translate-x-px" />
            <Stagger className="space-y-8">
              {timeline.map((t, i) => (
                <StaggerItem key={t.title}>
                  <div
                    className={`relative flex items-start gap-6 sm:w-1/2 ${
                      i % 2 === 1 ? "sm:ml-auto sm:flex-row" : "sm:flex-row-reverse sm:text-right"
                    }`}
                  >
                    <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink font-display text-xs font-extrabold uppercase text-white shadow-soft">
                      {t.year}
                    </div>
                    <div className="flex-1 rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                      <h3 className="text-lg font-bold">{t.title}</h3>
                      <p className="mt-1.5 text-muted">{t.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>

      <CTASection
        badge="Karriere"
        title="Du willst mit uns arbeiten?"
        subtitle="Werde Teil eines Teams, das Vertrieb mit Anspruch und Persönlichkeit lebt."
        primary={{ to: "/bewerben", label: "Jetzt bewerben" }}
        secondary={{ to: "/partner", label: "Partner werden" }}
      />
    </>
  );
}
