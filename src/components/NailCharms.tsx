import type { CharmId } from "../data/nails";

function starPoints(cx: number, cy: number, R: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? R : r;
    return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

/**
 * Charm buatan kode (flat + sedikit kilau). Untuk memakai gambar sendiri,
 * ganti isi <symbol> di bawah dengan <image href="/assets/charms/xxx.png" ... />
 * atau ubah komponen Charm supaya memakai <img>.
 * Wajib dipasang SATU kali di halaman (dipakai lewat <use href="#nc-...">).
 */
export function CharmDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="ncg-pink" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe3f1" />
          <stop offset="1" stopColor="#ff7fb8" />
        </linearGradient>
        <linearGradient id="ncg-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff6c2" />
          <stop offset="1" stopColor="#f2b134" />
        </linearGradient>
        <linearGradient id="ncg-silver" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9bfd6" />
        </linearGradient>
        <radialGradient id="ncg-pearl" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dccfc4" />
        </radialGradient>

        <symbol id="nc-heart" viewBox="0 0 100 100">
          <path
            d="M50 88C22 68 12 52 12 36a20 20 0 0 1 38-9 20 20 0 0 1 38 9c0 16-10 32-38 52z"
            fill="url(#ncg-pink)"
            stroke="#fff"
            strokeWidth="3"
          />
          <ellipse
            cx="32"
            cy="34"
            rx="9"
            ry="5"
            transform="rotate(-35 32 34)"
            fill="#fff"
            opacity=".75"
          />
        </symbol>

        <symbol id="nc-star" viewBox="0 0 100 100">
          <polygon
            points={starPoints(50, 54, 44, 19)}
            fill="url(#ncg-gold)"
            stroke="#fff"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <ellipse
            cx="42"
            cy="42"
            rx="6"
            ry="3.5"
            transform="rotate(-35 42 42)"
            fill="#fff"
            opacity=".8"
          />
        </symbol>

        <symbol id="nc-bow" viewBox="0 0 100 100">
          <g fill="url(#ncg-pink)" stroke="#fff" strokeWidth="3" strokeLinejoin="round">
            <path d="M50 50L10 26Q3 50 10 74z" />
            <path d="M50 50L90 26Q97 50 90 74z" />
            <path d="M43 58L32 92 49 79z" />
            <path d="M57 58L68 92 51 79z" />
            <circle cx="50" cy="50" r="10" />
          </g>
          <ellipse cx="26" cy="42" rx="7" ry="3" transform="rotate(-20 26 42)" fill="#fff" opacity=".7" />
        </symbol>

        <symbol id="nc-flower" viewBox="0 0 100 100">
          <g fill="#fff" stroke="#ffc4de" strokeWidth="2.5">
            <circle cx="50" cy="26" r="16" />
            <circle cx="72.8" cy="42.6" r="16" />
            <circle cx="64.1" cy="69.4" r="16" />
            <circle cx="35.9" cy="69.4" r="16" />
            <circle cx="27.2" cy="42.6" r="16" />
          </g>
          <circle cx="50" cy="50" r="11" fill="url(#ncg-gold)" stroke="#fff" strokeWidth="2" />
        </symbol>

        <symbol id="nc-pearl" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="38" fill="url(#ncg-pearl)" stroke="#fff" strokeWidth="3" />
          <ellipse cx="38" cy="36" rx="10" ry="6" transform="rotate(-35 38 36)" fill="#fff" opacity=".9" />
        </symbol>

        <symbol id="nc-sparkle" viewBox="0 0 100 100">
          <path
            d="M50 4C54 34 66 46 96 50 66 54 54 66 50 96 46 66 34 54 4 50 34 46 46 34 50 4z"
            fill="url(#ncg-silver)"
            stroke="#fff"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </symbol>
      </defs>
    </svg>
  );
}

export function CharmIcon({ id }: { id: CharmId }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" style={{ width: "100%", height: "100%", overflow: "visible" }}>
      <use href={`#nc-${id}`} width="100" height="100" />
    </svg>
  );
}
