import { useEffect, useRef, useState } from "react";

const DURATION_MS = 600;

/** Animates from the previously shown number to `target`. */
export function useCountUp(target: number): number {
  const [shown, setShown] = useState(0);
  const current = useRef(0);

  useEffect(() => {
    const from = current.current;
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    let frame = 0;

    function step(now: number) {
      const progress = instant ? 1 : Math.min(1, Math.max(0, now - start) / DURATION_MS);
      const eased = 1 - (1 - progress) ** 3;
      current.current = Math.round(from + (target - from) * eased);
      setShown(current.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return shown;
}
