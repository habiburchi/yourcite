import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ASSETS, WHATSAPP_NUMBER } from "../config";
import {
  DEFAULT_STYLE,
  FINGER_LABEL,
  NAIL_CHARMS,
  NAIL_COLORS,
  NAIL_FINISHES,
  NAIL_PATTERNS,
  NAIL_SHAPES,
  type Charm,
  type CharmId,
  type FinishId,
  type NailShape,
  type NailStyle,
  type PatternId,
  type Stroke,
} from "../data/nails";
import { CharmDefs, CharmIcon } from "./NailCharms";
import { NailDrawLayer, type Brush } from "./NailDrawLayer";

type Target = "all" | number;
type Tool = "color" | "pattern" | "draw" | "charm";

const TOOLS: { id: Tool; name: string }[] = [
  { id: "color", name: "Warna" },
  { id: "pattern", name: "Pattern" },
  { id: "draw", name: "Coret" },
  { id: "charm", name: "Charm" },
];

const BRUSH_COLORS = ["#ffffff", ...NAIL_COLORS.map((c) => c.hex)];
const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

/** Pilihan warna: swatch + pemilih warna bebas */
function ColorPicker({
  value,
  colors,
  onChange,
}: {
  value: string;
  colors: string[];
  onChange: (hex: string) => void;
}) {
  const custom = !colors.includes(value);
  return (
    <div className="nc-swatches">
      {colors.map((hex) => (
        <button
          key={hex}
          type="button"
          className={`nc-swatch${value === hex ? " on" : ""}`}
          style={{ background: hex }}
          aria-label={NAIL_COLORS.find((c) => c.hex === hex)?.name ?? hex}
          aria-pressed={value === hex}
          title={NAIL_COLORS.find((c) => c.hex === hex)?.name ?? hex}
          onClick={() => onChange(hex)}
        />
      ))}
      <label
        className={`nc-swatch nc-custom${custom ? " on" : ""}`}
        style={custom ? { background: value } : undefined}
        title="Pilih warna sendiri"
      >
        <span className="sr-only">Pilih warna sendiri</span>
        {!custom && <b aria-hidden="true">+</b>}
        <input
          type="color"
          value={value.length === 7 ? value : "#ff5fa8"}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

function Preview({
  shape,
  styles,
  strokes,
  charms,
  target,
  tool,
  brush,
  selCharm,
  onPick,
  onStroke,
  onSelectCharm,
  onMoveCharm,
}: {
  shape: NailShape;
  styles: NailStyle[];
  strokes: Stroke[][];
  charms: Charm[][];
  target: Target;
  tool: Tool;
  brush: Brush;
  selCharm: { nail: number; id: string } | null;
  onPick: (index: number) => void;
  onStroke: (nail: number, stroke: Omit<Stroke, "id">) => void;
  onSelectCharm: (nail: number, id: string) => void;
  onMoveCharm: (nail: number, id: string, x: number, y: number) => void;
}) {
  return (
    <div
      className={`nc-stage tool-${tool}`}
      style={{ aspectRatio: `${shape.w} / ${shape.h}` }}
      role="group"
      aria-label="Preview kuku"
    >
      {shape.nails.map((nail, i) => {
        const s = styles[i];
        const src = `${ASSETS}/nails/${shape.id}-${nail.finger}.webp`;
        return (
          <div
            key={nail.finger}
            className={`nc-nail finish-${s.finish}${target === i ? " active" : ""}`}
            style={
              {
                left: `${nail.left}%`,
                top: `${nail.top}%`,
                width: `${nail.width}%`,
                height: `${nail.height}%`,
                "--m": `url(${src})`,
                "--c": s.color,
                "--pc": s.patternColor,
              } as React.CSSProperties
            }
            role="button"
            tabIndex={0}
            aria-label={`Kuku ${FINGER_LABEL[nail.finger]}`}
            onClick={() => tool !== "draw" && onPick(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") onPick(i);
            }}
          >
            <span className="nc-fill" />
            {s.pattern !== "none" && (
              <span className="nc-pattern" data-pat={s.pattern} />
            )}
            {s.french && <span className="nc-french" />}
            {s.finish === "glitter" && <span className="nc-glitter" />}
            <NailDrawLayer
              strokes={strokes[i]}
              pxW={(nail.width / 100) * shape.w}
              pxH={(nail.height / 100) * shape.h}
              active={tool === "draw"}
              brush={brush}
              onCommit={(st) => onStroke(i, st)}
            />
            <img className="nc-shade" src={src} alt="" draggable={false} />
            <img
              className="nc-gloss"
              src={src.replace(".webp", "-hl.webp")}
              alt=""
              draggable={false}
            />
            {charms[i].map((c) => {
              const sel = selCharm?.nail === i && selCharm.id === c.id;
              return (
                <div
                  key={c.id}
                  className={`nc-charm${sel && tool === "charm" ? " sel" : ""}`}
                  style={{
                    left: `${c.x * 100}%`,
                    top: `${c.y * 100}%`,
                    width: `${c.size * 100}%`,
                  }}
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => {
                    if (tool !== "charm") return;
                    e.stopPropagation();
                    onSelectCharm(i, c.id);
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                    const r = e.currentTarget.parentElement!.getBoundingClientRect();
                    onMoveCharm(
                      i,
                      c.id,
                      clamp((e.clientX - r.left) / r.width, 0.02, 0.98),
                      clamp((e.clientY - r.top) / r.height, 0.02, 0.98),
                    );
                  }}
                >
                  <CharmIcon id={c.type} />
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export function CustomizerModal({ onClose }: { onClose: () => void }) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const uid = useRef(0);
  const nextId = () => String(++uid.current);

  const [shapeId, setShapeId] = useState(NAIL_SHAPES[0].id);
  const [styles, setStyles] = useState<NailStyle[]>(() =>
    Array.from({ length: 5 }, () => ({ ...DEFAULT_STYLE })),
  );
  const [strokes, setStrokes] = useState<Stroke[][]>(() =>
    Array.from({ length: 5 }, () => []),
  );
  const [charms, setCharms] = useState<Charm[][]>(() =>
    Array.from({ length: 5 }, () => []),
  );
  const strokeOrder = useRef<number[]>([]); // kuku mana yang dicoret, urut waktu
  const [target, setTarget] = useState<Target>("all");
  const [tool, setTool] = useState<Tool>("color");
  const [brush, setBrush] = useState<Brush>({ color: "#ff5fa8", size: 0.07, erase: false });
  const [selCharm, setSelCharm] = useState<{ nail: number; id: string } | null>(null);
  const [fingerSize, setFingerSize] = useState("");
  const [note, setNote] = useState("");

  const shape = useMemo(
    () => NAIL_SHAPES.find((s) => s.id === shapeId) ?? NAIL_SHAPES[0],
    [shapeId],
  );

  const current = styles[target === "all" ? 0 : target];
  const targets = target === "all" ? [0, 1, 2, 3, 4] : [target];

  const patch = (change: Partial<NailStyle>) =>
    setStyles((prev) =>
      prev.map((s, i) => (target === "all" || target === i ? { ...s, ...change } : s)),
    );

  const setMode = (mode: "all" | "each") => {
    if (mode === "all") {
      setStyles((prev) => prev.map(() => ({ ...prev[0] })));
      setTarget("all");
    } else {
      setTarget(0);
    }
  };

  // ---- coretan ----
  const addStroke = (nail: number, st: Omit<Stroke, "id">) => {
    setStrokes((prev) => prev.map((l, i) => (i === nail ? [...l, { id: nextId(), ...st }] : l)));
    strokeOrder.current.push(nail);
  };
  const undoStroke = () => {
    const nail = strokeOrder.current.pop();
    if (nail === undefined) return;
    setStrokes((prev) => prev.map((l, i) => (i === nail ? l.slice(0, -1) : l)));
  };
  const clearStrokes = () => {
    strokeOrder.current = [];
    setStrokes(Array.from({ length: 5 }, () => []));
  };
  const strokeCount = strokes.reduce((n, l) => n + l.length, 0);

  // ---- charm ----
  const addCharm = (type: CharmId) => {
    const added = targets.map((nail) => {
      const jitter = ((charms[nail].length % 3) - 1) * 0.14;
      const charm: Charm = {
        id: nextId(),
        type,
        x: clamp(0.5 + jitter, 0.1, 0.9),
        y: clamp(0.42 + jitter / 2, 0.1, 0.9),
        size: 0.45,
      };
      return { nail, charm };
    });
    setCharms((prev) =>
      prev.map((list, i) => {
        const found = added.find((a) => a.nail === i);
        return found ? [...list, found.charm] : list;
      }),
    );
    const last = added[added.length - 1];
    setSelCharm({ nail: last.nail, id: last.charm.id });
  };
  const updateCharm = (nail: number, id: string, change: Partial<Charm>) =>
    setCharms((prev) =>
      prev.map((l, i) => (i === nail ? l.map((c) => (c.id === id ? { ...c, ...change } : c)) : l)),
    );
  const removeCharm = () => {
    if (!selCharm) return;
    setCharms((prev) =>
      prev.map((l, i) => (i === selCharm.nail ? l.filter((c) => c.id !== selCharm.id) : l)),
    );
    setSelCharm(null);
  };
  const selected = selCharm
    ? charms[selCharm.nail].find((c) => c.id === selCharm.id)
    : undefined;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // ---- pesan WhatsApp ----
  const colorName = (hex: string) => NAIL_COLORS.find((c) => c.hex === hex)?.name ?? hex;
  const describe = (i: number) => {
    const s = styles[i];
    const counts = new Map<string, number>();
    charms[i].forEach((c) => {
      const n = NAIL_CHARMS.find((x) => x.id === c.type)?.name ?? c.type;
      counts.set(n, (counts.get(n) ?? 0) + 1);
    });
    const charmText = [...counts].map(([n, k]) => (k > 1 ? `${n} x${k}` : n)).join(", ");
    return [
      colorName(s.color),
      NAIL_FINISHES.find((f) => f.id === s.finish)?.name,
      s.french ? "French tip" : null,
      s.pattern !== "none"
        ? `Pattern ${NAIL_PATTERNS.find((p) => p.id === s.pattern)?.name} (${colorName(s.patternColor)})`
        : null,
      strokes[i].length ? "ada coretan" : null,
      charmText ? `Charm: ${charmText}` : null,
    ]
      .filter(Boolean)
      .join(", ");
  };

  const orderUrl = () => {
    const descs = shape.nails.map((_, i) => describe(i));
    const same = descs.every((d) => d === descs[0]);
    const lines = [
      "Halo, saya mau pesan Custom Nails:",
      `Bentuk: ${shape.name}`,
      ...(same
        ? [`Desain (semua jari): ${descs[0]}`]
        : shape.nails.map((n, i) => `- ${FINGER_LABEL[n.finger]}: ${descs[i]}`)),
      `Ukuran jari: ${fingerSize.trim() || "-"}`,
      `Catatan: ${note.trim() || "-"}`,
      "(Screenshot preview desain saya kirim terpisah)",
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const chip = (on: boolean, label: string, onClick: () => void) => (
    <button
      key={label}
      type="button"
      className={`nc-chip${on ? " on" : ""}`}
      aria-pressed={on}
      onClick={onClick}
    >
      {label}
    </button>
  );

  return createPortal(
    <div
      className="guide-overlay"
      style={{ position: "fixed", inset: 0, zIndex: 100 }}
      onClick={onClose}
    >
      <CharmDefs />
      <div
        className="guide-panel nc-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="nc-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtn}
          className="guide-close"
          onClick={onClose}
          aria-label="Tutup custom kuku"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        <div className="guide-scroll">
          <h2 id="nc-title" className="guide-heading">
            CUSTOM YOUR NAILS
          </h2>
          <p className="guide-sub">
            Pilih bentuk, warna, pattern, coret sendiri, dan tempel charm. Lihat
            preview-nya langsung, lalu kirim pesanan lewat WhatsApp.
          </p>

          <Preview
            shape={shape}
            styles={styles}
            strokes={strokes}
            charms={charms}
            target={target}
            tool={tool}
            brush={brush}
            selCharm={selCharm}
            onPick={(i) => target !== "all" && setTarget(i)}
            onStroke={addStroke}
            onSelectCharm={(nail, id) => setSelCharm({ nail, id })}
            onMoveCharm={(nail, id, x, y) => updateCharm(nail, id, { x, y })}
          />

          <div className="nc-controls">
            <section>
              <h3>1. Bentuk</h3>
              <div className="nc-chips">
                {NAIL_SHAPES.map((s) => chip(s.id === shapeId, s.name, () => setShapeId(s.id)))}
              </div>
            </section>

            <section>
              <h3>2. Atur untuk</h3>
              <div className="nc-chips">
                {chip(target === "all", "Semua kuku", () => setMode("all"))}
                {chip(target !== "all", "Per jari", () => setMode("each"))}
              </div>
              {target !== "all" && (
                <>
                  <div className="nc-chips nc-fingers">
                    {shape.nails.map((n, i) =>
                      chip(target === i, FINGER_LABEL[n.finger], () => setTarget(i)),
                    )}
                  </div>
                  <p className="nc-hint">Kamu juga bisa klik langsung kuku di preview.</p>
                </>
              )}
              <p className="nc-hint">Berlaku untuk Warna, Pattern, dan Charm. Coretan langsung digambar di kuku.</p>
            </section>
          </div>

          <div className="nc-tools">
            <div className="nc-tabs" role="tablist" aria-label="Alat custom">
              {TOOLS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tool === t.id}
                  className={`nc-tab${tool === t.id ? " on" : ""}`}
                  onClick={() => setTool(t.id)}
                >
                  {t.name}
                </button>
              ))}
            </div>

            {tool === "color" && (
              <div className="nc-tool-body">
                <h3>Warna dasar</h3>
                <ColorPicker
                  value={current.color}
                  colors={NAIL_COLORS.filter((c) => c.available).map((c) => c.hex)}
                  onChange={(hex) => patch({ color: hex })}
                />
                <p className="nc-hint">{colorName(current.color)}</p>
                <h3>Finish</h3>
                <div className="nc-chips">
                  {NAIL_FINISHES.map((f) =>
                    chip(current.finish === f.id, f.name, () => patch({ finish: f.id as FinishId })),
                  )}
                  {chip(current.french, "French tip", () => patch({ french: !current.french }))}
                </div>
              </div>
            )}

            {tool === "pattern" && (
              <div className="nc-tool-body">
                <h3>Pattern</h3>
                <div className="nc-chips">
                  {NAIL_PATTERNS.map((p) =>
                    chip(current.pattern === p.id, p.name, () => patch({ pattern: p.id as PatternId })),
                  )}
                </div>
                {current.pattern !== "none" && (
                  <>
                    <h3>Warna pattern</h3>
                    <ColorPicker
                      value={current.patternColor}
                      colors={BRUSH_COLORS}
                      onChange={(hex) => patch({ patternColor: hex })}
                    />
                  </>
                )}
              </div>
            )}

            {tool === "draw" && (
              <div className="nc-tool-body">
                <h3>Coret-coret langsung di kuku</h3>
                <ColorPicker
                  value={brush.color}
                  colors={BRUSH_COLORS}
                  onChange={(hex) => setBrush((b) => ({ ...b, color: hex, erase: false }))}
                />
                <label className="nc-field nc-range">
                  <span>Ukuran kuas</span>
                  <input
                    type="range"
                    min={0.02}
                    max={0.22}
                    step={0.01}
                    value={brush.size}
                    onChange={(e) => setBrush((b) => ({ ...b, size: Number(e.target.value) }))}
                  />
                </label>
                <div className="nc-chips">
                  {chip(!brush.erase, "Kuas", () => setBrush((b) => ({ ...b, erase: false })))}
                  {chip(brush.erase, "Penghapus", () => setBrush((b) => ({ ...b, erase: true })))}
                  <button type="button" className="nc-chip" onClick={undoStroke} disabled={!strokeCount}>
                    Undo
                  </button>
                  <button type="button" className="nc-chip" onClick={clearStrokes} disabled={!strokeCount}>
                    Hapus semua coretan
                  </button>
                </div>
              </div>
            )}

            {tool === "charm" && (
              <div className="nc-tool-body">
                <h3>Tempel charm</h3>
                <div className="nc-charms">
                  {NAIL_CHARMS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="nc-charm-btn"
                      onClick={() => addCharm(c.id)}
                      aria-label={`Tambah charm ${c.name}`}
                      title={c.name}
                    >
                      <CharmIcon id={c.id} />
                    </button>
                  ))}
                </div>
                <p className="nc-hint">
                  Klik charm untuk menempel, lalu geser di kuku. Klik charm di kuku untuk memilihnya.
                </p>
                {selected ? (
                  <div className="nc-selected">
                    <label className="nc-field nc-range">
                      <span>Ukuran charm</span>
                      <input
                        type="range"
                        min={0.15}
                        max={1}
                        step={0.01}
                        value={selected.size}
                        onChange={(e) =>
                          updateCharm(selCharm!.nail, selCharm!.id, { size: Number(e.target.value) })
                        }
                      />
                    </label>
                    <button type="button" className="nc-chip" onClick={removeCharm}>
                      Hapus charm ini
                    </button>
                  </div>
                ) : (
                  charms.some((l) => l.length) && (
                    <p className="nc-hint">Pilih salah satu charm di kuku untuk mengubah ukuran atau menghapusnya.</p>
                  )
                )}
              </div>
            )}
          </div>

          <div className="nc-controls">
            <section>
              <h3>Info pesanan</h3>
              <label className="nc-field">
                <span>Ukuran jari</span>
                <input
                  value={fingerSize}
                  onChange={(e) => setFingerSize(e.target.value)}
                  placeholder="Contoh: jempol XL, lainnya M"
                />
              </label>
              <label className="nc-field">
                <span>Catatan</span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Alamat, permintaan khusus, dll."
                  rows={2}
                />
              </label>
            </section>
          </div>

          <a className="nc-order" href={orderUrl()} target="_blank" rel="noreferrer">
            Pesan lewat WhatsApp
          </a>
          <p className="nc-hint nc-center">
            Tips: screenshot preview ini dan kirim ke WhatsApp bersama pesanan supaya desainnya terlihat jelas.
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
