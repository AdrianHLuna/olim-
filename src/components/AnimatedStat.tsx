"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  value: string;
  label: string;
}

function parseValue(raw: string) {
  const match = raw.match(/^(\D*)([\d,.]+)(.*)$/);
  if (!match) return null;
  const [, prefix, numeric, suffix] = match;
  const target = Number(numeric.replace(/[,.]/g, ""));
  if (Number.isNaN(target)) return null;
  return { prefix, target, suffix };
}

export default function AnimatedStat({ value }: AnimatedStatProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseValue(value);
    if (!parsed || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const node = ref.current;
    let frame: number;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1100;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(parsed.target * eased);
          setDisplay(`${parsed.prefix}${current.toLocaleString("es-MX")}${parsed.suffix}`);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <p ref={ref} className="font-heading text-3xl font-semibold text-primary">
      {display}
    </p>
  );
}
