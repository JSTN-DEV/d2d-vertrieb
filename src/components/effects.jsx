import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

/* ---------- Scroll progress bar ---------- */

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      setProgress(max > 0 ? scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] bg-transparent">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600"
        style={{ scaleX: progress }}
      />
    </div>
  );
}

/* ---------- Ambient floating orbs ---------- */

export function AmbientOrbs({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <motion.div
        className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-16 top-1/3 h-80 w-80 rounded-full bg-brand-100/50 blur-3xl"
        animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute bottom-10 left-1/3 h-56 w-56 rounded-full bg-brand-50 blur-2xl"
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  );
}

/* ---------- Infinite marquee ---------- */

export function Marquee({ items, speed = 28 }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-line bg-surface/80 py-4 backdrop-blur-sm">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-canvas to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-canvas to-transparent sm:w-24" />
      <div
        className="flex w-max gap-10 animate-marquee"
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-3 text-sm font-semibold text-ink-soft"
          >
            <span className="h-2 w-2 rounded-full bg-brand-500 animate-pulse-soft" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Animated counter ---------- */

function parseValue(str) {
  const match = str.match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { num: 0, suffix: str, decimals: 0 };
  const num = parseFloat(match[1]);
  const suffix = match[2];
  const decimals = match[1].includes(".") ? 1 : 0;
  return { num, suffix, decimals };
}

export function CountUp({ value, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { num, suffix, decimals } = parseValue(value);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { stiffness: 60, damping: 18 });
  const display = useTransform(spring, (v) =>
    decimals ? v.toFixed(decimals) + suffix : Math.round(v) + suffix
  );
  const [text, setText] = useState(value.startsWith("0") ? value : `0${suffix}`);

  useEffect(() => {
    if (inView) motionVal.set(num);
  }, [inView, num, motionVal]);

  useEffect(() => {
    const unsub = display.on("change", setText);
    return unsub;
  }, [display]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}

/* ---------- 3D tilt card ---------- */

export function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-6, 6]);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`transition-shadow duration-300 ${className}`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Glow border card wrapper ---------- */

export function GlowCard({ children, className = "" }) {
  return (
    <div className={`group relative ${className}`}>
      <div className="absolute -inset-px rounded-[1.6rem] bg-gradient-to-br from-brand-300/0 via-brand-400/0 to-brand-500/0 opacity-0 blur-sm transition-all duration-500 group-hover:from-brand-300/40 group-hover:via-brand-400/30 group-hover:to-brand-500/40 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </div>
  );
}

/* ---------- Floating continuous animation ---------- */

export function FloatWrap({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 5 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Parallax on scroll ---------- */

export function Parallax({ children, offset = 40, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, margin: "-10%" });
  const y = useMotionValue(0);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const viewCenter = window.innerHeight / 2;
      const diff = (center - viewCenter) / viewCenter;
      y.set(diff * offset);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset, y]);

  return (
    <motion.div ref={ref} style={{ y: inView ? y : 0 }} className={className}>
      {children}
    </motion.div>
  );
}

/* ---------- Animated step connector ---------- */

export function StepConnector({ steps, className = "" }) {
  return (
    <div className={`relative hidden lg:block ${className}`}>
      <div className="absolute left-0 right-0 top-7 h-px bg-line" />
      <motion.div
        className="absolute left-0 top-7 h-px bg-gradient-to-r from-brand-400 to-brand-600"
        initial={{ width: "0%" }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
      <div className="relative flex justify-between">
        {steps.map((_, i) => (
          <motion.div
            key={i}
            className="h-3 w-3 rounded-full bg-brand-500 ring-4 ring-brand-50"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 260 }}
          />
        ))}
      </div>
    </div>
  );
}

/* ---------- Shimmer text highlight ---------- */

export function ShimmerText({ children, className = "" }) {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10">{children}</span>
      <span
        className="pointer-events-none absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmer"
        aria-hidden="true"
      />
    </span>
  );
}

/* ---------- Decorative floating particles ---------- */

export function Particles({ count = 6, className = "" }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${12 + (i * 17) % 80}%`,
    top: `${8 + (i * 23) % 70}%`,
    size: 4 + (i % 3) * 2,
    delay: i * 0.7,
    duration: 4 + (i % 4),
  }));

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-brand-400/30"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{
            y: [0, -18, 0],
            opacity: [0.2, 0.7, 0.2],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
