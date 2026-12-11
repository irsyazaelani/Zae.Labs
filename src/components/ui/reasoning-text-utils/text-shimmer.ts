import type * as React from "react";

export const TEXT_SHIMMER_CLASS_NAME =
  "bg-[linear-gradient(110deg,currentColor_35%,hsl(var(--foreground))_50%,currentColor_65%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-[zae-text-shimmer_var(--shimmer-duration,2.2s)_linear_infinite]";

export const TEXT_SHIMMER_KEYFRAMES = `
@keyframes zae-text-shimmer {
  0% {
    background-position: 100% 0;
  }
  100% {
    background-position: -100% 0;
  }
}
`;

export function textShimmerStyle(durationSeconds: number): React.CSSProperties {
  return {
    ["--shimmer-duration" as string]: `${Math.max(0.6, durationSeconds)}s`,
  };
}
