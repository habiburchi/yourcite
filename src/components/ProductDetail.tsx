import { useState } from "react";
import { ASSETS, IG_URL, SHOPEE_URL } from "../config";
import { reviews } from "../data/content";
import { shapeFilters, sizeFilters, variantFilters } from "../data/filters";
import { products } from "../data/products";
import type { Product } from "../types";
import { toggleItem } from "../utils";
import { Chevron } from "./Chevron";
import { FilterChips } from "./FilterChips";
import { ProductCard } from "./ProductCard";

export function ProductDetail({
  product,
  onBack,
}: {
  product: Product;
  onBack: () => void;
}) {
  const [shape, setShape] = useState<string | null>(
    shapeFilters.includes(product.shape) ? product.shape : null,
  );
  const [variants, setVariants] = useState<string[]>(
    !product.custom && product.variants?.length === 1 ? product.variants : [],
  );
  const [sizes, setSizes] = useState<string[]>(
    !product.custom && product.sizes?.length === 1 ? product.sizes : [],
  );
  const isCustom = Boolean(product.custom);

  const shapeOptions = isCustom ? shapeFilters : [product.shape];
  const variantOptions = isCustom
    ? variantFilters
    : variantFilters.filter((v) => product.variants?.includes(v));
  const sizeOptions = isCustom
    ? sizeFilters
    : sizeFilters.filter((s) => product.sizes?.includes(s));
  const review = reviews[products.indexOf(product) % reviews.length];

  return (
    <section className="detail" aria-label={product.name}>
      <img
        className="detail-doodle left"
        src={`${ASSETS}/91591821e2ef0066.svg`}
        alt=""
      />
      <img
        className="detail-doodle right"
        src={`${ASSETS}/b28672c34860985d.svg`}
        alt=""
      />

      <div className="detail-card">
        <ProductCard product={product} notch={false} />
      </div>

      <h2 className="detail-title">MAKE IT YOURS!</h2>
      <p className="detail-sub">
        Customize your perfect nails with your favorite style.
      </p>

      <div className="detail-body">
        <div className="detail-filters">
          {shapeOptions.length > 0 && (
            <FilterChips
              title="Shape"
              items={shapeOptions}
              isOn={(item) => shape === item}
              onToggle={(item) => setShape(shape === item ? null : item)}
              disabled={!isCustom}
            />
          )}
          {variantOptions.length > 0 && (
            <FilterChips
              title="Variant"
              items={variantOptions}
              isOn={(item) => variants.includes(item)}
              onToggle={(item) => toggleItem(variants, setVariants, item)}
              disabled={!isCustom && variantOptions.length === 1}
            />
          )}
          {sizeOptions.length > 0 && (
            <FilterChips
              title="Size"
              items={sizeOptions}
              isOn={(item) => sizes.includes(item)}
              onToggle={(item) => toggleItem(sizes, setSizes, item)}
              disabled={!isCustom && sizeOptions.length === 1}
            />
          )}
        </div>

        <div className="detail-review">
          <img
            className="review-photo"
            src={`${ASSETS}/${review.photo}`}
            alt={`Foto review dari ${review.name}`}
          />
          <div className="stars" aria-label="5 out of 5 stars">
            ★★★★★
          </div>
          <p className="review-name">{review.name}</p>
          <p className="review-comment">{review.comment}</p>
        </div>
      </div>

      <div className="detail-actions">
        <button className="back-button" onClick={onBack} aria-label="Back">
          <Chevron dir="left" />
        </button>
        <a
          className="action-button"
          href={SHOPEE_URL}
          target="_blank"
          rel="noreferrer"
        >
          SHOPEE CART
        </a>
        <a
          className="action-button"
          href={IG_URL}
          target="_blank"
          rel="noreferrer"
        >
          DM IG FOR CONSULTATION
        </a>
      </div>
    </section>
  );
}
