import { ASSETS } from "../config";
import type { Product } from "../types";

export function ProductCard({
  product,
  onAdd,
  onOpen,
  notch = true,
}: {
  product: Product;
  onAdd?: () => void;
  onOpen?: () => void;
  notch?: boolean;
}) {
  const variant = [product.shape, product.finish].filter(Boolean).join(" • ");
  return (
    <article
      className={`product-card${onOpen ? " clickable" : ""}`}
      onClick={onOpen}
      tabIndex={onOpen ? 0 : undefined}
      onKeyDown={
        onOpen
          ? (e) => {
              if (e.key === "Enter" && e.target === e.currentTarget) onOpen();
            }
          : undefined
      }
    >
      <div className="product-top">
        <div className={`product-visual${notch ? " has-notch" : ""}`}>
          {product.image ? (
            <img
              src={`${ASSETS}/${product.image}`}
              alt={product.name}
              loading="lazy"
            />
          ) : (
            <span>Custom Nails</span>
          )}
        </div>
      </div>
      <div className="product-info">
        <p className="variant">{variant}</p>
        <div className="product-title">
          <h3>{product.name}</h3>
          <strong>{product.price}</strong>
        </div>
        <p className="product-description">{product.description}</p>
        {onAdd && (
          <button
            className="add-button"
            onClick={(e) => {
              e.stopPropagation();
              onAdd();
            }}
          >
            Add+
          </button>
        )}
      </div>
    </article>
  );
}
