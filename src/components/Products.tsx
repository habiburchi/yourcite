import { useMemo } from "react";
import { SHOPEE_URL } from "../config";
import { products } from "../data/products";
import type { Product } from "../types";
import { ProductCard } from "./ProductCard";

type Props = {
  query: string;
  onAdd: () => void;
  onOpen: (product: Product) => void;
};

export function Products({ query, onAdd, onOpen }: Props) {
  const filteredProducts = useMemo(() => {
    const value = query.trim().toLowerCase();
    return value
      ? products.filter((product) => product.name.toLowerCase().includes(value))
      : products;
  }, [query]);

  return (
    <section id="products" className="products section">
      <div className="section-heading">
        <h2>
          <b>PRODUCTS</b>
        </h2>
        <a
          className="shop-button"
          href={SHOPEE_URL}
          target="_blank"
          rel="noreferrer"
        >
          Shop Now
        </a>
      </div>
      {query && (
        <p className="results-label">
          {filteredProducts.length} result
          {filteredProducts.length === 1 ? "" : "s"} for “{query}”
        </p>
      )}
      <div className="products-scroll">
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.name}
              product={product}
              onAdd={onAdd}
              onOpen={() => onOpen(product)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
