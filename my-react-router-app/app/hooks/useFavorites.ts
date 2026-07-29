import { useState, useEffect } from "react";

const STORAGE_KEY = "shop_favorites";

function getSavedFavorites(): number[] {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    setFavorites(getSavedFavorites());
  }, []);

  function toggleFavorite(id: number) {
    setFavorites((prev) => {
      const newFavorites = prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newFavorites));
      return newFavorites;
    });
  }

  function isFavorite(id: number) {
    return favorites.includes(id);
  }

  return { favorites, toggleFavorite, isFavorite };
}
