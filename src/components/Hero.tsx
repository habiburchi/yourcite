import { useEffect, useState } from "react";
import { heroSlides } from "../data/products";
import type { Product } from "../types";
import { Chevron } from "./Chevron";
import { ProductCard } from "./ProductCard";

type Props = {
  onAdd: () => void;
  onOpen: (product: Product) => void;
  onNavigate: (id: string) => void;
};

// buang slide yang kosong (undefined)
const slides = heroSlides.filter((p): p is Product => Boolean(p));

export function Hero({ onAdd, onOpen, onNavigate }: Props) {
  const [slide, setSlide] = useState(0);

  // auto-geser carousel tiap 6 detik
  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(
      () => setSlide((s) => (s + 1) % slides.length),
      6000,
    );
    return () => window.clearInterval(timer);
  }, []);

  const goSlide = (delta: number) =>
    setSlide((s) => (s + delta + slides.length) % slides.length);

  return (
    <section id="home" className="hero">
      <div className="hero-copy reveal">
        <h1>Custom Press On Nails</h1>
        <p className="hero-sub">
          if you’ve been thinking about getting these,
          <br />
          here’s everything you need to know
          <br />
          before you make the move
        </p>
        <p className="eyebrow">@yourcitestudio</p>
        <button
          className="outline-button"
          onClick={() => onNavigate("products")}
        >
          Lihat Produk
        </button>
      </div>
      <img
        className="hero-character"
        src="/assets/chara.png"
        alt="Karakter YourCite"
      />
      {slides.length > 0 && (
        <div className="hero-art reveal">
          <div className="carousel">
            <button
              className="arrow"
              aria-label="Previous"
              onClick={() => goSlide(-1)}
            >
              <Chevron dir="left" />
            </button>
            <div className="carousel-card" key={slide}>
              <ProductCard
                product={slides[slide]}
                onAdd={onAdd}
                onOpen={() => onOpen(slides[slide])}
                notch={false}
              />
            </div>
            <button
              className="arrow"
              aria-label="Next"
              onClick={() => goSlide(1)}
            >
              <Chevron dir="right" />
            </button>
          </div>
          <div className="dots" role="tablist" aria-label="Featured products">
            {slides.map((p, i) => (
              <button
                key={p.name}
                role="tab"
                aria-selected={i === slide}
                aria-label={p.name}
                className={i === slide ? "active" : ""}
                onClick={() => setSlide(i)}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
