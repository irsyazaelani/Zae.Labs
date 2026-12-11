import * as React from "react";
import { cn } from "@/lib/utils";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/_-";

export interface TextScrambleProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  duration?: number;
}

export function TextScramble({
  text,
  duration = 380,
  className,
  style,
  ...props
}: TextScrambleProps) {
  const [display, setDisplay] = React.useState(text);
  const reduced =
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

  React.useEffect(() => {
    if (typeof window === "undefined" || reduced) return;

    const totalFrames = Math.max(6, Math.round(duration / 32));
    let frame = 0;

    const timer = window.setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * text.length);

      let out = "";
      for (let i = 0; i < text.length; i++) {
        if (i < resolvedCount || text[i] === " ") {
          out += text[i];
        } else {
          out += SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }
      }
      setDisplay(out);

      if (frame >= totalFrames) {
        window.clearInterval(timer);
        setDisplay(text);
      }
    }, 32);

    return () => window.clearInterval(timer);
  }, [text, duration, reduced]);

  return (
    <span className={cn("inline-block whitespace-nowrap", className)} style={style} {...props}>
      {reduced ? text : display}
    </span>
  );
}
