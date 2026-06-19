"use client";

import { useEffect, useRef, useState } from "react";

const DURATION_MS = 2600;

function easeOutQuart(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

function formatValue(value: number, end: number) {
  return end >= 100 ? Math.round(value) : Math.round(value * 10) / 10;
}

interface CountUpProps {
  end: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  active?: boolean;
}

export default function CountUp({
  end,
  prefix = "",
  suffix = "",
  className = "",
  active = true,
}: CountUpProps) {
  const [display, setDisplay] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!active || hasAnimated.current) return;

    hasAnimated.current = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      requestAnimationFrame(() => setDisplay(end));
      return;
    }

    const startTime = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / DURATION_MS, 1);
      const eased = easeOutQuart(progress);
      setDisplay(end * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [active, end]);

  return (
    <span className={`tabular-nums ${className}`}>
      {prefix}
      {formatValue(display, end)}
      {suffix}
    </span>
  );
}
