import { useEffect, useRef } from "react";
import type { Stroke } from "../data/nails";

const SCALE = 2; // resolusi canvas = 2x ukuran kuku di sumber, biar tetap halus

export type Brush = { color: string; size: number; erase: boolean };

function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke, w: number, h: number) {
  ctx.save();
  ctx.globalCompositeOperation = s.erase ? "destination-out" : "source-over";
  ctx.strokeStyle = s.color;
  ctx.fillStyle = s.color;
  ctx.lineWidth = s.size * w;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const [first, ...rest] = s.pts;
  if (rest.length === 0) {
    ctx.beginPath();
    ctx.arc(first[0] * w, first[1] * h, (s.size * w) / 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(first[0] * w, first[1] * h);
    rest.forEach(([x, y]) => ctx.lineTo(x * w, y * h));
    ctx.stroke();
  }
  ctx.restore();
}

/** Canvas coretan untuk satu kuku. Bentuknya dipotong oleh CSS mask (--m) di induknya. */
export function NailDrawLayer({
  strokes,
  pxW,
  pxH,
  active,
  brush,
  onCommit,
}: {
  strokes: Stroke[];
  pxW: number;
  pxH: number;
  active: boolean;
  brush: Brush;
  onCommit: (stroke: Omit<Stroke, "id">) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cur = useRef<Omit<Stroke, "id"> | null>(null);
  const W = Math.round(pxW * SCALE);
  const H = Math.round(pxH * SCALE);

  const redraw = () => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    strokes.forEach((s) => drawStroke(ctx, s, c.width, c.height));
    if (cur.current) drawStroke(ctx, { id: "live", ...cur.current }, c.width, c.height);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(redraw, [strokes, W, H]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };

  const finish = () => {
    if (!cur.current) return;
    const done = cur.current;
    cur.current = null;
    onCommit(done);
  };

  return (
    <canvas
      ref={ref}
      className="nc-draw"
      width={W}
      height={H}
      onPointerDown={(e) => {
        if (!active) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        cur.current = { color: brush.color, size: brush.size, erase: brush.erase, pts: [point(e)] };
        redraw();
      }}
      onPointerMove={(e) => {
        if (!cur.current) return;
        cur.current.pts.push(point(e));
        redraw();
      }}
      onPointerUp={finish}
      onPointerCancel={finish}
    />
  );
}
