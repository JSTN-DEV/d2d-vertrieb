import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Users,
  Target,
  GraduationCap,
  Search,
  Route as RouteIcon,
  Users2,
  LineChart,
  Phone,
  Wifi,
  Zap,
  ShieldCheck,
  Building2,
  Layers,
  TrendingUp,
  Star,
  HeartHandshake,
  Wallet,
  Rocket,
  Sparkles as SparklesIcon,
} from "lucide-react";
import {
  Container,
  Section,
  Button,
  Badge,
  Card,
  IconBox,
  Reveal,
  Stagger,
  StaggerItem,
  SectionHeading,
} from "../components/ui.jsx";
import { CTASection } from "../components/sections.jsx";
import { Sparkle, Dots, Ring, Squiggle, Arrow } from "../components/Doodles.jsx";

const HERO_IMG =
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80";
const APPLICANTS_IMG =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1100&q=80";

const trustPoints = [
  "Persönlicher Kundenkontakt",
  "Messbare Ergebnisse",
  "Professionelle Vertriebsteams",
];

const kpis = [
  { value: "100%", label: "Einsatz" },
  { value: "12+", label: "Teams" },
  { value: "20K+", label: "Kundengespräche" },
  { value: "90+", label: "erfolgreiche Projekte" },
];

const services = [
  {
    icon: <Users className="h-6 w-6" />,
    title: "Door2Door Vertrieb",
    text: "Wir sprechen Kunden persönlich vor Ort an und schaffen direkte, vertrauensvolle Verbindungen zwischen Unternehmen und Zielgruppe.",
  },
  {
    icon: <Target className="h-6 w-6" />,
    title: "Neukundengewinnung",
    text: "Wir helfen Unternehmen dabei, neue Kunden effizient, planbar und nachhaltig zu gewinnen.",
  },
  {
    icon: <GraduationCap className="h-6 w-6" />,
    title: "Teamaufbau & Schulung",
    text: "Wir rekrutieren, schulen und begleiten motivierte Vertriebsteams mit klaren Standards und Zielen.",
  },
];

const whyPoints = [
  {
    title: "Menschen kaufen lieber von Menschen",
    text: "Echte Gespräche schaffen eine Verbindung, die kein Werbebanner ersetzen kann.",
  },
  {
    title: "Direkter Kontakt schafft Vertrauen",
    text: "Persönliche Beratung auf Augenhöhe überzeugt nachhaltig.",
  },
  {
    title: "Sofortiges Feedback vom Markt",
    text: "Wir erkennen Bedürfnisse in Echtzeit und reagieren flexibel.",
  },
  {
    title: "Mehr Abschlüsse durch persönliche Beratung",
    text: "Individuelle Lösungen führen zu höheren Conversion-Raten.",
  },
];

const steps = [
  {
    icon: <Search className="h-6 w-6" />,
    title: "Analyse",
    text: "Wir verstehen Produkt, Markt und Zielgruppe im Detail.",
  },
  {
    icon: <RouteIcon className="h-6 w-6" />,
    title: "Strategie",
    text: "Wir entwickeln den passenden Vertriebsansatz für Ihre Ziele.",
  },
  {
    icon: <Users2 className="h-6 w-6" />,
    title: "Teamaufbau",
    text: "Wir stellen motivierte, geschulte Vertriebsteams zusammen.",
  },
  {
    icon: <LineChart className="h-6 w-6" />,
    title: "Umsetzung & Reporting",
    text: "Wir setzen um und liefern transparente Ergebnisse.",
  },
];

const industries = [
  { icon: <Phone className="h-6 w-6" />, label: "Telekommunikation" },
  { icon: <Wifi className="h-6 w-6" />, label: "Glasfaser" },
  { icon: <Zap className="h-6 w-6" />, label: "Energie" },
  { icon: <ShieldCheck className="h-6 w-6" />, label: "Versicherungen" },
  { icon: <Building2 className="h-6 w-6" />, label: "Regionale Dienstleistungen" },
  { icon: <Layers className="h-6 w-6" />, label: "Weitere Vertriebsmodelle" },
];

const benefits = [
  { icon: <HeartHandshake className="h-6 w-6" />, title: "Starkes Coaching", text: "Persönliche Begleitung von Tag eins an." },
  { icon: <Wallet className="h-6 w-6" />, title: "Attraktive Verdienstmöglichkeiten", text: "Leistung, die sich auszahlt." },
  { icon: <Rocket className="h-6 w-6" />, title: "Klare Entwicklungschancen", text: "Echte Perspektiven mit Aufstieg." },
  { icon: <Users className="h-6 w-6" />, title: "Junges motiviertes Team", text: "Gemeinsam wachsen und gewinnen." },
];

/* ---------------- Hero ---------------- */

function FloatingCard({ className = "", children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute rounded-2xl border border-line bg-white/95 p-3.5 shadow-float backdrop-blur ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-10 sm:pt-14">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-50 blur-3xl" />
        <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl" />
      </div>

      <Container>
        <div className="grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-16">
          {/* Left */}
          <div>
            <Reveal>
              <Badge>Moderner Direktvertrieb</Badge>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.03] sm:text-5xl md:text-[3.6rem]">
                Wir bringen starke Marken{" "}
                <span className="relative whitespace-nowrap text-brand-600">
                  direkt zu den
                  <Squiggle className="absolute -bottom-3 left-0 hidden h-4 w-full text-brand-300 sm:block" />
                </span>{" "}
                <span className="text-brand-600">Menschen.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                Persönlicher Door2Door Vertrieb für Unternehmen, die sichtbar
                wachsen wollen – mit echten Gesprächen, motivierten Teams und
                messbaren Ergebnissen.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/bewerben" variant="primary" size="lg">
                  Jetzt bewerben
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
                <Button to="/partner" variant="secondary" size="lg">
                  Partner werden
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
                {trustPoints.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-sm font-medium text-ink-soft">
                    <CheckCircle2 className="h-5 w-5 text-brand-500" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="pointer-events-none absolute inset-0 -z-10">
              <Ring className="absolute -right-6 -top-8 h-28 w-28 text-brand-200 animate-spin-slow" />
              <Dots className="absolute -left-8 bottom-16 h-20 w-20 text-brand-200" />
              <Sparkle className="absolute right-10 bottom-2 h-8 w-8 text-brand-300 animate-floaty" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="absolute inset-x-6 top-6 -z-10 aspect-[4/5] rounded-[2.5rem] bg-brand-500/90" />
              <div className="overflow-hidden rounded-[2.5rem] border border-line bg-surface shadow-card">
                <img
                  src={HERO_IMG}
                  alt="Selbstbewusster Vertriebsmitarbeiter"
                  loading="eager"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              {/* Floating stat cards */}
              <FloatingCard className="-left-4 top-10 sm:-left-8" delay={0.5}>
                <div className="flex items-center gap-3">
                  <IconBox tone="brand" className="h-10 w-10">
                    <TrendingUp className="h-5 w-5" />
                  </IconBox>
                  <div>
                    <p className="font-display text-xl font-extrabold leading-none">350+</p>
                    <p className="text-xs text-muted">erfolgreiche Abschlüsse</p>
                  </div>
                </div>
              </FloatingCard>

              <FloatingCard className="-right-3 top-28 sm:-right-7" delay={0.65}>
                <div className="flex items-center gap-3">
                  <IconBox tone="ink" className="h-10 w-10">
                    <Star className="h-5 w-5" />
                  </IconBox>
                  <div>
                    <p className="font-display text-xl font-extrabold leading-none">95%</p>
                    <p className="text-xs text-muted">Kundenzufriedenheit</p>
                  </div>
                </div>
              </FloatingCard>

              <FloatingCard className="-left-3 bottom-24 sm:-left-6" delay={0.8}>
                <div className="flex items-center gap-3">
                  <IconBox tone="light" className="h-10 w-10">
                    <Users2 className="h-5 w-5" />
                  </IconBox>
                  <div>
                    <p className="font-display text-xl font-extrabold leading-none">12+</p>
                    <p className="text-xs text-muted">aktive Teams</p>
                  </div>
                </div>
              </FloatingCard>

              <FloatingCard className="-right-3 bottom-6 w-44 sm:-right-8" delay={0.95}>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-ink-soft">Performance</p>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[0.65rem] font-bold text-brand-600">
                    +24%
                  </span>
                </div>
                <div className="mt-2.5 flex h-12 items-end gap-1.5">
                  {[40, 62, 48, 74, 58, 88, 96].map((h, i) => (
                    <motion.span
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.6, delay: 1 + i * 0.06 }}
                      className={`w-full rounded-full ${i === 6 ? "bg-brand-500" : "bg-brand-200"}`}
                    />
                  ))}
                </div>
              </FloatingCard>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------------- KPI strip ---------------- */

function KpiStrip() {
  return (
    <Container>
      <Reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line shadow-soft md:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="bg-surface px-6 py-8 text-center transition-colors hover:bg-brand-50/40">
              <p className="font-display text-4xl font-extrabold text-ink sm:text-5xl">
                {k.value}
              </p>
              <p className="mt-2 text-sm font-medium text-muted">{k.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Container>
  );
}

/* ---------------- Page ---------------- */

export default function Home() {
  return (
    <>
      <Hero />

      <div className="pt-4">
        <KpiStrip />
      </div>

      {/* Was wir machen */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Was wir machen"
            title="Vertrieb, der Menschen erreicht"
            intro="Drei Leistungen, mit denen wir Marken näher zu ihren Kunden bringen."
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.title}>
                <Card className="h-full">
                  <IconBox>{s.icon}</IconBox>
                  <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Warum Direktvertrieb */}
      <Section className="pt-0">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Warum Direktvertrieb?"
                title="Der persönliche Weg"
                highlight="überzeugt."
                intro="Im direkten Gespräch entsteht Vertrauen – und genau dort entstehen die besten Abschlüsse."
              />
              <Reveal delay={0.15}>
                <div className="mt-8 flex items-center gap-4 text-muted">
                  <Arrow className="h-12 w-14 text-brand-300" />
                  <span className="text-sm font-medium">Echte Nähe statt anonymer Werbung</span>
                </div>
              </Reveal>
            </div>

            <Stagger className="space-y-4">
              {whyPoints.map((p, i) => (
                <StaggerItem key={p.title}>
                  <div className="group flex gap-5 rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ink font-display text-lg font-extrabold text-white transition-colors group-hover:bg-brand-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold">{p.title}</h3>
                      <p className="mt-1.5 text-muted">{p.text}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>

      {/* Unser Ablauf */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            center
            eyebrow="Unser Ablauf"
            title="In vier Schritten zum Erfolg"
            intro="Ein klarer, planbarer Prozess – von der Analyse bis zum messbaren Ergebnis."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <StaggerItem key={s.title}>
                <Card className="relative h-full">
                  <span className="absolute right-6 top-6 font-display text-5xl font-extrabold text-canvas">
                    {i + 1}
                  </span>
                  <IconBox>{s.icon}</IconBox>
                  <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Für wen wir arbeiten */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Für wen wir arbeiten"
            title="Branchen, die wir bewegen"
            intro="Überall dort, wo Produkte Erklärung und Nähe brauchen, sind wir stark."
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <StaggerItem key={ind.label}>
                <div className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                  <IconBox className="transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    {ind.icon}
                  </IconBox>
                  <span className="text-lg font-semibold">{ind.label}</span>
                  <ArrowUpRight className="ml-auto h-5 w-5 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Warum Bewerber zu uns kommen */}
      <Section className="pt-0">
        <Container>
          <div className="overflow-hidden rounded-[2.5rem] border border-line bg-surface shadow-card">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[20rem] overflow-hidden">
                <img
                  src={APPLICANTS_IMG}
                  alt="Motiviertes junges Vertriebsteam"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />
                <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 px-4 py-3 shadow-float backdrop-blur">
                  <div className="flex items-center gap-2">
                    <SparklesIcon className="h-5 w-5 text-brand-500" />
                    <span className="font-display text-sm font-bold">Karriere mit Perspektive</span>
                  </div>
                </div>
              </div>

              <div className="p-8 sm:p-12">
                <Badge>Karriere</Badge>
                <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                  Mehr als nur ein Job.
                </h2>
                <p className="mt-4 text-lg text-muted">
                  Bei uns lernst du Vertrieb, Kommunikation und persönliches
                  Wachstum in einem leistungsstarken Team.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {benefits.map((b) => (
                    <div
                      key={b.title}
                      className="group rounded-2xl border border-line bg-canvas/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:bg-white hover:shadow-soft"
                    >
                      <IconBox className="h-10 w-10">{b.icon}</IconBox>
                      <h3 className="mt-4 font-bold">{b.title}</h3>
                      <p className="mt-1 text-sm text-muted">{b.text}</p>
                    </div>
                  ))}
                </div>

                <Button to="/bewerben" variant="primary" className="mt-9">
                  Jetzt bewerben
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <CTASection
        badge="Bereit?"
        title="Bereit für den nächsten Schritt?"
        subtitle="Ob als Partner oder als Bewerber – wir freuen uns auf den Austausch."
        secondary={{ to: "/partner", label: "Partner werden" }}
        primary={{ to: "/bewerben", label: "Jetzt bewerben" }}
      />
    </>
  );
}
