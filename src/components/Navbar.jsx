import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "./ui.jsx";

const links = [
  { to: "/", label: "Home" },
  { to: "/partner", label: "Partner" },
  { to: "/ueber-uns", label: "Über uns" },
  { to: "/bewerben", label: "Bewerben" },
];

function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label="D2D Vertrieb Startseite">
      <motion.span
        whileHover={{ scale: 1.08, rotate: -4 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 18 }}
        className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-white shadow-soft"
      >
        <span className="font-display text-lg font-extrabold leading-none">
          D<span className="text-brand-400">2</span>D
        </span>
      </motion.span>
      <span className="font-display text-lg font-extrabold tracking-tight text-ink transition-colors group-hover:text-brand-600">
        Vertrieb
      </span>
    </Link>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled ? "pt-2 sm:pt-3" : "pt-3 sm:pt-5"
        }`}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-8">
          <nav
            className={`flex items-center justify-between rounded-full border px-3 py-2.5 pl-5 transition-all duration-300 ${
              scrolled
                ? "border-line bg-white/85 shadow-soft backdrop-blur-xl"
                : "border-transparent bg-white/55 backdrop-blur-md"
            }`}
          >
            <Logo />

            <div className="hidden items-center gap-1 lg:flex">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? "text-ink"
                        : "text-ink-soft hover:text-ink"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-canvas"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="hidden lg:block">
              <Button to="/bewerben" variant="primary">
                Jetzt bewerben
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>

            <button
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-ink lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menü öffnen"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/20 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 top-24 rounded-3xl border border-line bg-white p-3 shadow-card"
            >
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `block rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-canvas text-ink"
                        : "text-ink-soft hover:bg-canvas hover:text-ink"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Button to="/bewerben" variant="primary" size="lg" className="mt-2 w-full">
                Jetzt bewerben
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
