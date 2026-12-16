import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { shapeFilters, sizeFilters, variantFilters } from "../data/filters";
import { newCollection } from "../data/products";
import { useInView } from "../hooks/useInView";
import type { Product } from "../types";
import { toggleItem } from "../utils";
import { FilterChips } from "./FilterChips";
import { ProductCard } from "./ProductCard";

type Props = {
  onAdd: () => void;
  onOpen: (product: Product) => void;
  onNavigate: (id: string) => void;
};

export function Collection({ onAdd, onOpen, onNavigate }: Props) {
  const [sectionRef, seen] = useInView<HTMLElement>(0.25);

  const [shape, setShape] = useState<string | null>(null);
  const [variants, setVariants] = useState<string[]>([]);
  const [sizes, setSizes] = useState<string[]>([]);

  const collection = useMemo(
    () =>
      newCollection.filter(
        (p) =>
          (!shape || p.shape === shape) &&
          (variants.length === 0 ||
            variants.some((v) => p.variants?.includes(v))) &&
          (sizes.length === 0 || sizes.some((s) => p.sizes?.includes(s))),
      ),
    [shape, variants, sizes],
  );

  // ---- scrollbar kustom di bawah deretan kartu ----
  const rowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [scrollInfo, setScrollInfo] = useState({ start: 0, size: 100 });

  const updateScroll = () => {
    const el = rowRef.current;
    if (!el || el.scrollWidth <= 0) return;
    setScrollInfo({
      start: (el.scrollLeft / el.scrollWidth) * 100,
      size: Math.min(100, (el.clientWidth / el.scrollWidth) * 100),
    });
  };

  useEffect(() => {
    updateScroll();
    window.addEventListener("resize", updateScroll);
    return () => window.removeEventListener("resize", updateScroll);
  }, [collection]);

  const scrollToPointer = (clientX: number) => {
    const row = rowRef.current;
    const track = trackRef.current;
    if (!row || !track) return;
    const rect = track.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    row.scrollLeft = ratio * row.scrollWidth - row.clientWidth / 2;
  };

  const startDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (rowRef.current) rowRef.current.style.scrollSnapType = "none";
    scrollToPointer(e.clientX);
  };

  const moveDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging.current) scrollToPointer(e.clientX);
  };

  const endDrag = () => {
    dragging.current = false;
    if (rowRef.current) rowRef.current.style.scrollSnapType = "";
  };

  return (
    <section
      id="new"
      ref={sectionRef}
      className={`collection section${seen ? " seen" : ""}`}
    >
      <div className="section-heading">
        <h2>
          <b>NEW</b> <em>Collection</em>
        </h2>
        <button className="shop-button" onClick={() => onNavigate("products")}>
          Shop Now
        </button>
      </div>
      <div className="collection-body">
        <aside className="filters" aria-label="Filter collection">
          <div className="filter-group">
            <FilterChips
              title="Shape"
              items={shapeFilters}
              isOn={(item) => shape === item}
              onToggle={(item) => setShape(shape === item ? null : item)}
            />
          </div>
          <div className="filter-group">
            <FilterChips
              title="Variant"
              items={variantFilters}
              isOn={(item) => variants.includes(item)}
              onToggle={(item) => toggleItem(variants, setVariants, item)}
            />
          </div>
          <div className="filter-group">
            <FilterChips
              title="Size"
              items={sizeFilters}
              isOn={(item) => sizes.includes(item)}
              onToggle={(item) => toggleItem(sizes, setSizes, item)}
            />
          </div>
        </aside>
        <div className="collection-cards">
          <div className="card-row" ref={rowRef} onScroll={updateScroll}>
            {collection.length ? (
              collection.map((product) => (
                <ProductCard
                  key={product.name}
                  product={product}
                  onAdd={onAdd}
                  onOpen={() => onOpen(product)}
                />
              ))
            ) : (
              <p className="empty">
                Belum ada produk yang cocok dengan filter.
              </p>
            )}
          </div>
          <div
            className="scroll-track"
            ref={trackRef}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <span
              style={{
                width: `${scrollInfo.size}%`,
                marginLeft: `${scrollInfo.start}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
