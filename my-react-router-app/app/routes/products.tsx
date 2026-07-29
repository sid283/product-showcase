import { useState, useEffect, useRef, useCallback, use, useMemo } from "react";
import type { Product, SortOrder } from "~/types/product";
import { useAppDispatch, useAppSelector } from "~/store";
import {
  setProducts,
  setCategories,
  setLoading,
  setError,
  setVisibleCount,
} from "~/store/productsSlice";
import { useFavorites } from "~/hooks/useFavorites";
import { Filters } from "~/components/Filters";
import ProductCard from "~/components/ProductCard";
import "~/styles/products.scss";
import { BATCH_SIZE } from "~/constants";

const API_BASE = "https://fakestoreapi.com";

export default function ProductsPage() {
  const dispatch = useAppDispatch();
  const { items, categories, loading, error, filters, visibleCount } = useAppSelector(
    (state) => state.products,
  );
  const { toggleFavorite, isFavorite } = useFavorites();
  const loaderRef = useRef<HTMLDivElement>(null);

  const fetchProducts = async () => {
    try {
      dispatch(setLoading(true));
      const productsRes = await fetch(`${API_BASE}/products`);
      const productsData: Product[] = await productsRes.json();
      dispatch(setProducts(productsData));
    } catch (err) {
      dispatch(setError(err instanceof Error ? err.message : "Something went wrong"));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const fetchCategories = async () => {
    try {
      const categoriesRes = await fetch(`${API_BASE}/products/categories`);
      const categoriesData: string[] = await categoriesRes.json();
      dispatch(setCategories(categoriesData));
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const filtered = useMemo(
    () => applyFilters(items, filters.category, filters.minRating, filters.sortOrder),
    [items, filters.category, filters.minRating, filters.sortOrder],
  );

  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasMore) {
        dispatch(setVisibleCount(Math.min(visibleCount + BATCH_SIZE, filtered.length)));
      }
    },
    [hasMore, filtered.length, visibleCount, dispatch],
  );

  useEffect(() => {
    const node = loaderRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(handleObserver, {
      rootMargin: "200px",
    });
    observer.observe(node);

    return () => observer.disconnect();
  }, [handleObserver]);

  if (loading) {
    return (
      <div className="page-wrapper">
        <div className="loading-container">
          <div className="spinner" />
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wrapper">
        <div className="error-container">
          <h2>Oops!</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <header className="page-header">
        <div className="header-content">
          <h1>Shop</h1>
          <p className="product-count">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>
      </header>

      <Filters
        categories={categories}
        selectedCategory={filters.category}
        minRating={filters.minRating}
        sortOrder={filters.sortOrder}
      />

      {visibleProducts.length === 0 ?
        <p className="empty-state">No products match your filters.</p>
      : <div className="products-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={isFavorite(product.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      }

      <div ref={loaderRef} className="scroll-loader">
        {hasMore && <div className="spinner" />}
      </div>
    </div>
  );
}

function applyFilters(
  products: Product[],
  category: string,
  minRating: number,
  sort: SortOrder,
): Product[] {
  let result = [...products];

  if (category !== "all") {
    result = result.filter((p) => p.category === category);
  }

  if (minRating > 0) {
    result = result.filter((p) => p.rating.rate >= minRating);
  }

  if (sort === "asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === "desc") {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}
