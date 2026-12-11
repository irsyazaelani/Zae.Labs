import * as React from "react";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(prefersReducedMotion);

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useLazyRef<T>(init: () => T): React.MutableRefObject<T> {
  const ref = React.useRef<T | null>(null);
  if (ref.current === null) {
    ref.current = init();
  }
  return ref as React.MutableRefObject<T>;
}

/** Under-damped spring integration with fixed sub-steps for crisp thumb overshoot. */
export function springStep(
  state: { position: number; velocity: number },
  target: number,
  delta: number,
  stiffness = 380,
  damping = 21,
): void {
  const dtTotal = Math.min(Math.max(delta, 0), 0.05);
  const steps = Math.max(1, Math.ceil(dtTotal / 0.008));
  const dt = dtTotal / steps;

  for (let i = 0; i < steps; i++) {
    const accel = (target - state.position) * stiffness - state.velocity * damping;
    state.velocity += accel * dt;
    state.position += state.velocity * dt;
  }
}

export function useAnimationLoop(
  ref: React.RefObject<HTMLElement | null>,
  step: (timeSec: number, deltaSec: number) => boolean,
): { kick: () => void } {
  const stepRef = React.useRef(step);
  const rafRef = React.useRef<number | null>(null);
  const lastTimeRef = React.useRef<number | null>(null);
  const mountedRef = React.useRef(true);
  const tickRef = React.useRef<(nowMs: number) => void>(() => {});

  React.useLayoutEffect(() => {
    stepRef.current = step;
  });

  React.useEffect(() => {
    tickRef.current = (nowMs: number) => {
      rafRef.current = null;
      if (!mountedRef.current || !ref.current) return;

      const prevMs = lastTimeRef.current ?? nowMs;
      const deltaSec = Math.min((nowMs - prevMs) / 1000, 0.05);
      lastTimeRef.current = nowMs;

      const keepGoing = stepRef.current(nowMs / 1000, deltaSec);
      if (keepGoing && mountedRef.current) {
        rafRef.current = window.requestAnimationFrame(tickRef.current);
      } else {
        lastTimeRef.current = null;
      }
    };
  }, [ref]);

  const kick = React.useCallback(() => {
    if (typeof window === "undefined" || !mountedRef.current) return;
    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(tickRef.current);
    }
  }, []);

  React.useEffect(() => {
    mountedRef.current = true;
    kick();
    return () => {
      mountedRef.current = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = null;
    };
  }, [kick]);

  return React.useMemo(() => ({ kick }), [kick]);
}
