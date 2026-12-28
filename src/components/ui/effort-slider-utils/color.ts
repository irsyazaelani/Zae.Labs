import * as React from "react";
import type { RGB } from "./math";

export type ColorToken = readonly [string, string];
export type Palette<K extends string = string> = Record<K, RGB>;

function hslToRgb(h: number, s: number, l: number): RGB {
  const sNorm = s / 100;
  const lNorm = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sNorm * Math.min(lNorm, 1 - lNorm);
  const f = (n: number) =>
    lNorm - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(255 * f(0)), Math.round(255 * f(8)), Math.round(255 * f(4))];
}

function parseColorString(raw: string, fallback: string): RGB {
  const value = raw.trim() || fallback.trim();

  if (value.startsWith("#")) {
    let hex = value.slice(1);
    if (hex.length === 3) {
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    }
    if (hex.length >= 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return [r, g, b];
      }
    }
  }

  const rgbMatch = value.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }

  // Supports bare Tailwind/shadcn HSL triplets like "215.4 16.3% 46.9%" or "hsl(0 0% 100%)"
  const hslMatch = value.match(
    /(?:hsl\(\s*)?([\d.]+)[\s,]+([\d.]+)%[\s,]+([\d.]+)%/i,
  );
  if (hslMatch) {
    return hslToRgb(Number(hslMatch[1]), Number(hslMatch[2]), Number(hslMatch[3]));
  }

  if (value !== fallback.trim()) {
    return parseColorString(fallback, "#71717b");
  }
  return [113, 113, 123];
}

export function usePalette<T extends Record<string, ColorToken>>(
  ref: React.RefObject<HTMLElement | null>,
  tokens: T,
  onChange?: () => void,
): React.RefObject<Palette<keyof T & string> | null> {
  const paletteRef = React.useRef<Palette<keyof T & string> | null>(null);
  const tokensRef = React.useRef(tokens);
  const onChangeRef = React.useRef(onChange);

  React.useLayoutEffect(() => {
    tokensRef.current = tokens;
    onChangeRef.current = onChange;
  });

  React.useEffect(() => {
    const resolve = () => {
      const el = ref.current ?? document.documentElement;
      const styles = typeof window !== "undefined" ? getComputedStyle(el) : null;
      const next: Record<string, RGB> = {};

      for (const [key, [varName, fallback]] of Object.entries(tokensRef.current)) {
        const raw = styles ? styles.getPropertyValue(varName) : "";
        next[key] = parseColorString(raw, fallback);
      }

      paletteRef.current = next as Palette<keyof T & string>;
      onChangeRef.current?.();
    };

    resolve();

    if (typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(resolve);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme", "data-song"],
    });
    return () => observer.disconnect();
  }, [ref]);

  return paletteRef;
}
