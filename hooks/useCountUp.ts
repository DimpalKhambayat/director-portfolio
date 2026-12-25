import { useEffect, useState } from 'react';

interface CountUpOptions {
  target: number;
  active: boolean;
  duration?: number;
  delay?: number;
}

export function useCountUp({
  target,
  active,
  duration = 1100,
  delay = 0,
}: CountUpOptions): number {
  const [value, setValue] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? target : 0;
    }
    return target;
  });

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof requestAnimationFrame === 'undefined') {
      setValue(target);
      return;
    }

    let rafId = 0;
    let startTime = 0;

    const timeoutId = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!startTime) startTime = now;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Calm easeOutCubic settling curve
        const eased = 1 - Math.pow(1 - progress, 3);
        const nextVal = Math.round(eased * target);
        setValue(nextVal);

        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          setValue(target);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, delay, duration, target]);

  return value;
}
