import type { Product } from "~/types/product";

interface Props {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: Props) {
  const fullStars = Math.round(product.rating.rate);

  return (
    <div className={`product-card${isFavorite ? " is-favorite" : ""}`}>
      <div className="card-image">
        <img src={product.image} alt={product.title} loading="lazy" decoding="async" />
        <span className="card-category">{product.category}</span>
        <button
          className={`favorite-btn${isFavorite ? " active" : ""}`}
          onClick={() => onToggleFavorite(product.id)}>
          <svg
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={2}>
            <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </button>
      </div>

      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>

        <div className="card-rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={`star${i <= fullStars ? " filled" : ""}`}>
              ★
            </span>
          ))}
          <span className="rating-text">({product.rating.count})</span>
        </div>

        <div className="card-price">${product.price.toFixed(2)}</div>
      </div>
    </div>
  );
}
