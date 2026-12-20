import { useCallback, useEffect, useRef, useState } from "react";
import { ASSETS, VIDEOS } from "../config";
import { testimonials, type Testimonial } from "../data/testimonials";
import { useInView } from "../hooks/useInView";
import { Chevron } from "./Chevron";

type CardProps = {
  item: Testimonial;
  pos: number; // 0 = tengah, -1 = kiri, 1 = kanan, lainnya tersembunyi
  playing: boolean;
  onPlay: () => void;
  onStop: () => void;
  onSelect: () => void;
};

function VideoCard({
  item,
  pos,
  playing,
  onPlay,
  onStop,
  onSelect,
}: CardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const active = pos === 0;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.play().catch(onStop);
    else video.pause();
  }, [playing, onStop]);

  return (
    <div
      className="testi-slide"
      data-pos={Math.abs(pos) > 1 ? "far" : pos}
      aria-hidden={!active}
      onClick={active ? undefined : onSelect}
    >
      <article className="testi-card">
        <video
          ref={videoRef}
          src={`${VIDEOS}/${item.video}#t=0.1`}
          poster={item.poster ? `${ASSETS}/${item.poster}` : undefined}
          preload="metadata"
          playsInline
          onClick={active ? (playing ? onStop : onPlay) : undefined}
          onEnded={onStop}
          aria-label={`Video review dari ${item.name}`}
        />
        {active && !playing && (
          <button
            className="testi-play"
            onClick={onPlay}
            aria-label={`Putar video review dari ${item.name}`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
            </svg>
          </button>
        )}
      </article>
    </div>
  );
}

export function Testimonials() {
  const [ref, seen] = useInView<HTMLElement>(0.2);
  const [playing, setPlaying] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const [hover, setHover] = useState(false);
  const touchX = useRef<number | null>(null);
  const total = testimonials.length;

  const stop = useCallback(() => setPlaying(null), []);

  // pindah ke video lain (berputar: setelah terakhir kembali ke pertama)
  const goTo = (index: number) => setPage(((index % total) + total) % total);

  // geser ke video lain -> hentikan video yang sedang diputar
  useEffect(() => {
    setPlaying((current) => (current === page ? current : null));
  }, [page]);

  // auto-geser (berhenti saat video diputar atau kursor di atasnya)
  useEffect(() => {
    if (total < 2 || playing !== null || hover) return;
    const timer = window.setInterval(
      () => setPage((p) => (p + 1) % total),
      6000,
    );
    return () => window.clearInterval(timer);
  }, [playing, hover, page, total]);

  // posisi tiap video relatif ke yang di tengah (-1, 0, 1, ...)
  const posOf = (i: number) => {
    let d = (((i - page) % total) + total) % total;
    if (d > total / 2) d -= total;
    return d;
  };

  // swipe di HP
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) goTo(page + (dx < 0 ? 1 : -1));
  };

  return (
    <section
      ref={ref}
      id="testimonials"
      className={`testimonials section${seen ? " seen" : ""}`}
    >
      <h2 className="testi-logo" aria-label="Nails Diary">
        <span className="logo-line1" aria-hidden="true">
          <span className="logo-nails">Nails</span>
          <svg className="logo-star" viewBox="0 0 24 24">
            <path d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.3l7.1-.7L12 2z" />
          </svg>
        </span>
        <span className="logo-line2" aria-hidden="true">
          <img
            className="logo-nail"
            src={`${ASSETS}/65bfbe64df4e55dd.svg`}
            alt=""
          />
          <span className="logo-diary">Diary</span>
        </span>
      </h2>

      <div
        className="testi-wrap"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <button
          className="testi-arrow"
          onClick={() => goTo(page - 1)}
          aria-label="Video sebelumnya"
        >
          <Chevron dir="left" />
        </button>

        <div
          className="testi-track"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {testimonials.map((item, i) => (
            <VideoCard
              key={item.video}
              item={item}
              pos={posOf(i)}
              playing={playing === i}
              onPlay={() => setPlaying(i)}
              onStop={stop}
              onSelect={() => goTo(i)}
            />
          ))}
        </div>

        <button
          className="testi-arrow"
          onClick={() => goTo(page + 1)}
          aria-label="Video berikutnya"
        >
          <Chevron dir="right" />
        </button>
      </div>

      <div className="testi-dots" role="tablist" aria-label="Pilih video">
        {testimonials.map((item, i) => (
          <button
            key={item.video}
            role="tab"
            aria-selected={i === page}
            aria-label={`Video ${i + 1}`}
            className={i === page ? "on" : ""}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  );
}
