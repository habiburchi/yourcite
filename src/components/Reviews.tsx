import { useEffect, useRef, useState } from "react";
import { ASSETS } from "../config";
import { reviews } from "../data/reviews";
import { useInView } from "../hooks/useInView";
import { Chevron } from "./Chevron";

function Star() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.6l3.1 6.9 7.5.8-5.6 5.1 1.6 7.4L12 17.9l-6.6 3.9 1.6-7.4L1.4 9.3l7.5-.8L12 1.6Z" />
    </svg>
  );
}

function ReviewLogo() {
  return (
    <h2 className="crev-logo">
      <span className="crev-logo-pretty">pretty</span>
      <span className="crev-logo-say">Hands Say</span>
      <svg className="crev-logo-star" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 0l3.2 7.6 8.3.7-6.3 5.5 1.9 8.1L12 17.4l-7.1 4.5 1.9-8.1L.5 8.3l8.3-.7L12 0Z" />
      </svg>
      <img
        className="crev-logo-nail"
        src={`${ASSETS}/65bfbe64df4e55dd.svg`}
        alt=""
      />
    </h2>
  );
}

export function Reviews() {
  const [ref, seen] = useInView<HTMLElement>(0.2);
  const [page, setPage] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [hover, setHover] = useState(false);
  const touchX = useRef<number | null>(null);
  const total = reviews.length;
  const item = reviews[page];

  const goTo = (index: number, d?: 1 | -1) => {
    const next = ((index % total) + total) % total;
    setDir(d ?? (next >= page ? 1 : -1));
    setPage(next);
  };

  // auto-geser, berhenti saat kursor di atas kartu
  useEffect(() => {
    if (total < 2 || hover) return;
    const timer = window.setInterval(() => {
      setDir(1);
      setPage((p) => (p + 1) % total);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [hover, page, total]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) goTo(page + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  };

  return (
    <section ref={ref} id="reviews" className={`crev${seen ? " seen" : ""}`}>
      <ReviewLogo />

      <div
        className="crev-wrap"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <button
          className="crev-arrow"
          onClick={() => goTo(page - 1, -1)}
          aria-label="Review sebelumnya"
        >
          <Chevron dir="left" />
        </button>

        <div
          className="crev-stage"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-live="polite"
        >
          <article
            key={page}
            className={`crev-card ${dir > 0 ? "from-r" : "from-l"}`}
          >
            <img
              className="crev-photo"
              src={`${ASSETS}/${item.image}`}
              alt={`Foto review dari ${item.name}`}
            />
            <span className="crev-name">{item.name}</span>
            <p className="crev-text">“{item.text}”</p>
            <div
              className="crev-stars"
              role="img"
              aria-label={`${item.rating} dari 5 bintang`}
            >
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className={i < item.rating ? "on" : ""}>
                  <Star />
                </span>
              ))}
            </div>
          </article>
        </div>

        <button
          className="crev-arrow"
          onClick={() => goTo(page + 1, 1)}
          aria-label="Review berikutnya"
        >
          <Chevron dir="right" />
        </button>
      </div>

      <div className="crev-dots" role="tablist" aria-label="Pilih review">
        {reviews.map((r, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === page}
            aria-label={`Review ${i + 1}`}
            className={i === page ? "on" : ""}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      <img className="crev-chara" src={`${ASSETS}/chara.png`} alt="" />
    </section>
  );
}
