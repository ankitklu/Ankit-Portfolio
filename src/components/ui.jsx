import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "./Icons";

export const EASE = [0.2, 0.7, 0.2, 1];

/** Fade + rise (+ soft blur) when scrolled into view. Respects reduced motion via MotionConfig. */
export function Reveal({ as = "div", children, delay = 0, y = 26, className, ...rest }) {
  const Tag = motion[as] ?? motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Numbered eyebrow + serif title + optional lede, used by every section. */
export function SectionHead({ num, label, title, lede }) {
  return (
    <header className="shead">
      <Reveal className="eyebrow">
        <span className="eyebrow__num">{num}</span>
        <span className="eyebrow__rule" aria-hidden="true" />
        {label}
      </Reveal>
      <Reveal as="h2" className="shead__title" delay={0.05}>
        {title}
      </Reveal>
      {lede && (
        <Reveal as="p" className="shead__lede" delay={0.1}>
          {lede}
        </Reveal>
      )}
    </header>
  );
}

/** Counts up to `value` the first time it is on screen. */
export function CountUp({ value, decimals = 0, prefix = "", suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [v, setV] = useState(reduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setV(value);
      return;
    }
    let raf;
    let t0;
    const tick = (t) => {
      t0 ??= t;
      const k = Math.min(1, (t - t0) / (duration * 1000));
      setV(value * (1 - Math.pow(1 - k, 4)));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduced]);

  const text = v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  return (
    <span ref={ref} className="num">
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

export function Chip({ children, tone }) {
  return <span className={"chip" + (tone ? ` chip--${tone}` : "")}>{children}</span>;
}

/** Anchor styled as a button. `variant`: solid | ghost | link */
export function LinkButton({ href, children, variant = "ghost", external = true, onClick, ...rest }) {
  const ext = external && href?.startsWith("http");
  return (
    <a
      className={`btn btn--${variant}`}
      href={href}
      onClick={onClick}
      {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      <span>{children}</span>
      {ext && <ArrowUpRight className="btn__ico" />}
    </a>
  );
}
