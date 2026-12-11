import * as React from "react";

export interface CanvasSurface {
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
}

export function useCanvas(
  ref: React.RefObject<HTMLCanvasElement | null>,
  onResize?: (surface: CanvasSurface) => void,
): React.RefObject<CanvasSurface | null> {
  const surfaceRef = React.useRef<CanvasSurface | null>(null);
  const onResizeRef = React.useRef(onResize);

  React.useLayoutEffect(() => {
    onResizeRef.current = onResize;
  });

  React.useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const update = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(0, rect.width);
      const height = Math.max(0, rect.height);
      const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;

      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const surface: CanvasSurface = { canvas, context, width, height, dpr };
      surfaceRef.current = surface;
      onResizeRef.current?.(surface);
    };

    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(canvas);
    return () => {
      ro.disconnect();
    };
  }, [ref]);

  return surfaceRef;
}
