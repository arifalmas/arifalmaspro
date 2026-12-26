"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion, useInView } from "@/lib/useInView";

type Props = { value: number; decimals?: number; suffix?: string };

const format = (n: number, decimals: number) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** The final number is server rendered; the count-up is only decoration. */
export function CountUp({ value, decimals = 0, suffix = "" }: Props) {
  const [ref, inView] = useInView<HTMLDataElement>(0.6);
  const [current, setCurrent] = useState(value);
  const done = useRef(false);

  useEffect(() => {
    if (!inView || done.current || prefersReducedMotion()) return;
    let frame = 0;
    const started = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 1400);
      setCurrent(value * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else done.current = true;
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      setCurrent(value);
    };
  }, [inView, value]);

  return (
    <data ref={ref} value={value}>
      {format(current, decimals)}
      {suffix}
    </data>
  );
}
