import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, Button, Reveal, Badge } from "./ui.jsx";
import { Sparkle, Dots, Ring, CircleBurst, PlusGrid } from "./Doodles.jsx";
import { AmbientOrbs, Particles } from "./effects.jsx";

/* Final CTA block reused across pages */
export function CTASection({
  badge = "Los geht's",
  title,
  subtitle,
  primary,
  secondary,
}) {
  return (
    <Section className="pt-4">
      <Container>
        <Reveal>
          <motion.div
            whileHover={{ scale: 1.005 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="group relative overflow-hidden rounded-[2.5rem] border border-line bg-surface px-7 py-14 text-center shadow-card sm:px-12 sm:py-20"
          >
            <div className="pointer-events-none absolute -inset-px rounded-[2.5rem] bg-gradient-to-r from-brand-300/0 via-brand-400/30 to-brand-500/0 opacity-0 blur-md transition-opacity duration-700 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-0 -z-10">
              <AmbientOrbs />
              <Sparkle className="absolute left-8 top-10 h-7 w-7 text-brand-300 animate-floaty sm:left-16" />
              <Ring className="absolute -right-6 top-6 h-24 w-24 text-brand-200 animate-spin-slow" />
              <Dots className="absolute bottom-6 left-10 h-16 w-16 text-brand-200" />
              <CircleBurst className="absolute bottom-10 right-16 hidden h-14 w-14 text-brand-300 sm:block" />
              <Particles count={5} />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <Badge>{badge}</Badge>
              <motion.h2
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="mt-5 text-3xl font-extrabold sm:text-4xl md:text-5xl"
              >
                {title}
              </motion.h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{subtitle}</p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {secondary && (
                  <Button to={secondary.to} variant="secondary" size="lg">
                    {secondary.label}
                  </Button>
                )}
                {primary && (
                  <Button to={primary.to} variant="primary" size="lg">
                    {primary.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* Compact inner page hero (Partner / Über uns / Bewerben) */
export function PageHero({ badge, title, highlight, subtitle, children }) {
  return (
    <section className="relative overflow-hidden pt-12 sm:pt-16">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <AmbientOrbs />
        <motion.div
          className="absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-brand-50 blur-3xl opacity-70"
          animate={{ scale: [1, 1.06, 1], opacity: [0.6, 0.85, 0.6] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <Dots className="absolute right-10 top-24 hidden h-20 w-20 text-brand-200 sm:block" />
        <Sparkle className="absolute left-8 top-28 hidden h-8 w-8 text-brand-300 animate-floaty md:block" />
        <PlusGrid className="absolute bottom-20 left-12 hidden h-16 w-16 text-brand-200 lg:block" />
        <Particles count={8} />
      </div>
      <Container>
        <div className="mx-auto max-w-3xl py-16 text-center sm:py-20">
          <Reveal>
            <Badge>{badge}</Badge>
          </Reveal>
          <Reveal delay={0.06} blur>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.04] sm:text-5xl md:text-6xl">
              {title}{" "}
              {highlight && (
                <motion.span
                  className="inline-block text-brand-600"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  {highlight}
                </motion.span>
              )}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted sm:text-xl">
              {subtitle}
            </p>
          </Reveal>
          {children && (
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {children}
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
