import { Link } from "react-router-dom";
import { motion } from "framer-motion";

/* ---------- Layout ---------- */

export function Container({ className = "", children }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({ id, className = "", children }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`}>
      {children}
    </section>
  );
}

/* ---------- Buttons ---------- */

const sizes = {
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export function Button({
  as = "link",
  to = "#",
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 will-change-transform active:scale-[0.98] focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200";
  const variants = {
    primary:
      "bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:bg-black hover:shadow-card",
    secondary:
      "bg-white text-ink ring-1 ring-line shadow-soft hover:-translate-y-0.5 hover:ring-brand-300 hover:text-brand-700",
    brand:
      "bg-brand-500 text-white shadow-soft hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-card",
    ghost: "text-ink hover:text-brand-700",
  };
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (as === "a") {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    );
  }
  if (as === "button") {
    return (
      <button className={cls} {...props}>
        {children}
      </button>
    );
  }
  return (
    <Link to={to} className={cls} {...props}>
      {children}
    </Link>
  );
}

/* ---------- Badge / Eyebrow ---------- */

export function Badge({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700 ring-1 ring-brand-100 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
      {children}
    </span>
  );
}

export function Eyebrow({ children, className = "" }) {
  return (
    <span
      className={`text-xs font-bold uppercase tracking-[0.18em] text-brand-600 ${className}`}
    >
      {children}
    </span>
  );
}

/* ---------- Card ---------- */

export function Card({ className = "", children, hover = true }) {
  return (
    <div
      className={`rounded-3xl border border-line bg-surface p-7 shadow-soft transition-all duration-300 ${
        hover ? "hover:-translate-y-1 hover:shadow-card hover:border-brand-200" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function IconBox({ children, tone = "brand", className = "" }) {
  const tones = {
    brand: "bg-brand-50 text-brand-600 ring-brand-100",
    ink: "bg-ink text-white ring-ink/10",
    light: "bg-canvas text-ink ring-line",
  };
  return (
    <div
      className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 ${tones[tone]} ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------- Scroll Reveal ---------- */

export function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.09 } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "", y = 24 }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Section heading ---------- */

export function SectionHeading({ eyebrow, title, intro, center = false, highlight }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-[2.7rem]">
          {title}{" "}
          {highlight && <span className="text-brand-600">{highlight}</span>}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
