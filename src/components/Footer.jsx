import { Link } from "react-router-dom";
import { Mail, Phone, ArrowUpRight } from "lucide-react";
import { Container } from "./ui.jsx";

const nav = [
  { to: "/", label: "Home" },
  { to: "/partner", label: "Partner" },
  { to: "/ueber-uns", label: "Über uns" },
  { to: "/bewerben", label: "Bewerben" },
];

const legal = [
  { to: "/impressum", label: "Impressum" },
  { to: "/datenschutz", label: "Datenschutz" },
];

export default function Footer() {
  return (
    <footer className="pb-8">
      <Container>
        <div className="overflow-hidden rounded-[2.5rem] bg-ink px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-ink">
                  <span className="font-display text-lg font-extrabold leading-none">
                    D<span className="text-brand-500">2</span>D
                  </span>
                </span>
                <span className="font-display text-lg font-extrabold tracking-tight">
                  Vertrieb
                </span>
              </div>
              <p className="mt-5 max-w-sm text-[0.975rem] leading-relaxed text-white/65">
                Moderner Direktvertrieb für Unternehmen und Bewerber.
              </p>

              <div className="mt-7 space-y-3 text-sm">
                <a
                  href="mailto:info@d2d-vertrieb.de"
                  className="flex items-center gap-3 text-white/75 transition-colors hover:text-white"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
                    <Mail className="h-4 w-4" />
                  </span>
                  info@d2d-vertrieb.de
                </a>
                <a
                  href="tel:+49000000000"
                  className="flex items-center gap-3 text-white/75 transition-colors hover:text-white"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
                    <Phone className="h-4 w-4" />
                  </span>
                  +49 000 000000
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white/40">
                Navigation
              </h4>
              <ul className="mt-5 space-y-3">
                {nav.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1 text-[0.975rem] text-white/75 transition-colors hover:text-white"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white/40">
                Rechtliches
              </h4>
              <ul className="mt-5 space-y-3">
                {legal.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-[0.975rem] text-white/75 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} D2D Vertrieb. Alle Rechte vorbehalten.</p>
            <p>Mit Anspruch entwickelt – moderner Door2Door Vertrieb.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
