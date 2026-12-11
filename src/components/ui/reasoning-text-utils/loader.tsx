import * as React from "react";
import { cn } from "@/lib/utils";

export interface LoaderProps {
  variant?: "ascii-line" | "ascii-braille" | "dots";
  size?: number;
  speed?: number;
  label?: string;
  className?: string;
}

const ASCII_LINE_FRAMES = ["|", "/", "-", "\\"] as const;
const ASCII_BRAILLE_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"] as const;
const DOT_FRAMES = ["·", "•", "●", "•"] as const;

export function Loader({
  variant = "ascii-line",
  size = 14,
  speed = 1,
  label = "Loading",
  className,
}: LoaderProps) {
  const frames =
    variant === "ascii-braille"
      ? ASCII_BRAILLE_FRAMES
      : variant === "dots"
      ? DOT_FRAMES
      : ASCII_LINE_FRAMES;
  const [frameIndex, setFrameIndex] = React.useState(0);

  React.useEffect(() => {
    const intervalMs = Math.max(45, Math.round(110 / Math.max(0.2, speed)));
    const timer = window.setInterval(() => {
      setFrameIndex((i) => (i + 1) % frames.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [frames.length, speed]);

  return (
    <span
      role="img"
      aria-label={label}
      className={cn(
        "inline-flex items-center justify-center font-mono leading-none select-none",
        className,
      )}
      style={{ fontSize: size, width: size, height: size }}
    >
      {frames[frameIndex % frames.length]}
    </span>
  );
}
