import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  HeartHandshake,
  Wallet,
  Users,
  TrendingUp,
  BookOpen,
  Sprout,
  MessageCircle,
  Flame,
  Lightbulb,
  Trophy,
  Clock,
  Smile,
  CheckCircle2,
  Send,
  PartyPopper,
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
import { PageHero } from "../components/sections.jsx";

const expects = [
  { icon: <HeartHandshake className="h-6 w-6" />, title: "Persönliches Coaching", text: "Individuelle Begleitung und echtes Mentoring." },
  { icon: <Wallet className="h-6 w-6" />, title: "Attraktive Verdienstmöglichkeiten", text: "Deine Leistung zahlt sich direkt aus." },
  { icon: <Users className="h-6 w-6" />, title: "Junges Team", text: "Motivierte Kolleg:innen mit gemeinsamem Ziel." },
  { icon: <TrendingUp className="h-6 w-6" />, title: "Aufstiegschancen", text: "Klare Karrierewege bis ins Management." },
  { icon: <BookOpen className="h-6 w-6" />, title: "Praxisnahes Lernen", text: "Lernen durch echtes Tun – von Tag eins an." },
  { icon: <Sprout className="h-6 w-6" />, title: "Persönliche Entwicklung", text: "Wachse fachlich und menschlich über dich hinaus." },
];

const skills = [
  { icon: <MessageCircle className="h-5 w-5" />, label: "Kommunikationsstärke" },
  { icon: <Flame className="h-5 w-5" />, label: "Motivation" },
  { icon: <Lightbulb className="h-5 w-5" />, label: "Lernbereitschaft" },
  { icon: <Trophy className="h-5 w-5" />, label: "Ehrgeiz" },
  { icon: <Clock className="h-5 w-5" />, label: "Zuverlässigkeit" },
  { icon: <Smile className="h-5 w-5" />, label: "Freude am Umgang mit Menschen" },
];

const journey = [
  { title: "Bewerbung", text: "Du sendest uns dein kurzes Formular." },
  { title: "Kennenlernen", text: "Wir lernen uns persönlich kennen." },
  { title: "Einarbeitung", text: "Strukturiertes Onboarding und Training." },
  { title: "Start im Vertrieb", text: "Du startest begleitet im Team." },
  { title: "Entwicklung", text: "Du wächst und übernimmst Verantwortung." },
];

/* ---------- Form field helpers ---------- */

const inputBase =
  "w-full rounded-2xl border border-line bg-canvas/50 px-4 py-3.5 text-ink placeholder:text-muted/70 transition-all duration-200 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100";

function Field({ label, children, required }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink-soft">
        {label} {required && <span className="text-brand-500">*</span>}
      </span>
      {children}
    </label>
  );
}

function ApplicationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    vorname: "",
    nachname: "",
    email: "",
    telefon: "",
    wohnort: "",
    alter: "",
    erfahrung: "",
    starttermin: "",
    motivation: "",
  });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: window.scrollY - 60, behavior: "smooth" });
  };

  return (
    <Card hover={false} className="overflow-hidden p-0 sm:p-0">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center px-7 py-16 text-center sm:px-12"
          >
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.1, type: "spring", stiffness: 240, damping: 14 }}
              className="grid h-20 w-20 place-items-center rounded-full bg-brand-50 text-brand-600"
            >
              <PartyPopper className="h-10 w-10" />
            </motion.div>
            <h3 className="mt-7 text-2xl font-extrabold sm:text-3xl">
              Vielen Dank!
            </h3>
            <p className="mt-4 max-w-md text-lg text-muted">
              Deine Bewerbung wurde erfolgreich übermittelt. Wir melden uns
              zeitnah bei dir.
            </p>
            <Button
              as="button"
              type="button"
              variant="secondary"
              className="mt-8"
              onClick={() => {
                setSubmitted(false);
                setForm({
                  vorname: "",
                  nachname: "",
                  email: "",
                  telefon: "",
                  wohnort: "",
                  alter: "",
                  erfahrung: "",
                  starttermin: "",
                  motivation: "",
                });
              }}
            >
              Neue Bewerbung senden
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="p-7 sm:p-10"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Vorname" required>
                <input className={inputBase} required value={form.vorname} onChange={update("vorname")} placeholder="Max" />
              </Field>
              <Field label="Nachname" required>
                <input className={inputBase} required value={form.nachname} onChange={update("nachname")} placeholder="Mustermann" />
              </Field>
              <Field label="E-Mail" required>
                <input type="email" className={inputBase} required value={form.email} onChange={update("email")} placeholder="max@beispiel.de" />
              </Field>
              <Field label="Telefonnummer" required>
                <input type="tel" className={inputBase} required value={form.telefon} onChange={update("telefon")} placeholder="+49 …" />
              </Field>
              <Field label="Wohnort">
                <input className={inputBase} value={form.wohnort} onChange={update("wohnort")} placeholder="Berlin" />
              </Field>
              <Field label="Alter">
                <input type="number" min="16" max="99" className={inputBase} value={form.alter} onChange={update("alter")} placeholder="24" />
              </Field>
              <Field label="Hast du bereits Vertriebserfahrung?">
                <div className="relative">
                  <select
                    className={`${inputBase} appearance-none pr-10`}
                    value={form.erfahrung}
                    onChange={update("erfahrung")}
                  >
                    <option value="" disabled>
                      Bitte auswählen
                    </option>
                    <option value="ja">Ja</option>
                    <option value="nein">Nein</option>
                    <option value="ein-bisschen">Ein bisschen</option>
                  </select>
                  <svg className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" viewBox="0 0 20 20" fill="none">
                    <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Field>
              <Field label="Frühester Starttermin">
                <input type="date" className={inputBase} value={form.starttermin} onChange={update("starttermin")} />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Warum möchtest du bei uns starten?">
                <textarea
                  rows={5}
                  className={`${inputBase} resize-none`}
                  value={form.motivation}
                  onChange={update("motivation")}
                  placeholder="Erzähl uns kurz, was dich motiviert …"
                />
              </Field>
            </div>

            <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
              <p className="text-sm text-muted">
                Mit dem Absenden stimmst du der Verarbeitung deiner Daten zu.
              </p>
              <Button as="button" type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                Bewerbung absenden
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  );
}

export default function Bewerben() {
  return (
    <>
      <PageHero
        badge="Karriere starten"
        title="Starte deine Karriere im"
        highlight="Door2Door Vertrieb."
        subtitle="Du bist kommunikativ, motiviert und willst dich persönlich weiterentwickeln? Dann werde Teil unseres Teams."
      >
        <Button as="a" href="#bewerbung" variant="primary" size="lg">
          Jetzt bewerben
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Button>
      </PageHero>

      {/* Was dich erwartet */}
      <Section>
        <Container>
          <SectionHeading
            eyebrow="Was dich erwartet"
            title="Deine Vorteile bei uns"
            intro="Sechs gute Gründe, warum sich der Start bei D2D Vertrieb lohnt."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expects.map((c) => (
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

      {/* Was du mitbringen solltest */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            center
            eyebrow="Was du mitbringen solltest"
            title="Das wünschen wir uns"
            intro="Erfahrung ist kein Muss – deine Persönlichkeit zählt."
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <StaggerItem key={s.label}>
                <div className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                    {s.icon}
                  </span>
                  <span className="font-semibold">{s.label}</span>
                  <CheckCircle2 className="ml-auto h-5 w-5 text-brand-500 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </Section>

      {/* Dein Weg bei uns */}
      <Section className="pt-0">
        <Container>
          <SectionHeading
            center
            eyebrow="Dein Weg bei uns"
            title="In fünf Schritten zum Start"
            intro="Ein transparenter Prozess – von der Bewerbung bis zur Entwicklung."
          />
          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-line lg:block" />
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {journey.map((p, i) => (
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

      {/* Application form */}
      <Section id="bewerbung" className="pt-0">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              center
              eyebrow="Bewerbungsformular"
              title="Jetzt bewerben"
              intro="Fülle das Formular aus – wir melden uns zeitnah bei dir."
            />
          </div>
          <Reveal>
            <div className="mx-auto mt-12 max-w-3xl">
              <ApplicationForm />
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
