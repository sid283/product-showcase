import type { SortOrder } from "~/types/product";
import { useAppDispatch } from "~/store";
import { setCategory, setMinRating, setSortOrder, setVisibleCount } from "~/store/productsSlice";
import { BATCH_SIZE } from "~/constants";

interface Props {
  categories: string[];
  selectedCategory: string;
  minRating: number;
  sortOrder: SortOrder;
}

export const Filters = ({ categories, selectedCategory, minRating, sortOrder }: Props) => {
  const dispatch = useAppDispatch();

  function handleCategoryChange(cat: string) {
    dispatch(setCategory(cat));
    dispatch(setVisibleCount(BATCH_SIZE));
  }

  function handleRatingChange(rating: number) {
    dispatch(setMinRating(rating));
    dispatch(setVisibleCount(BATCH_SIZE));
  }

  function handleSortChange(order: SortOrder) {
    dispatch(setSortOrder(order));
    dispatch(setVisibleCount(BATCH_SIZE));
  }
  return (
    <div className="filter-bar">
      <div className="filter-content">
        <div className="filter-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}>
            <option value="all">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="rating">Rating</label>
          <select
            id="rating"
            value={minRating}
            onChange={(e) => handleRatingChange(Number(e.target.value))}>
            <option value={0}>Any</option>
            <option value={3}>3+ stars</option>
            <option value={3.5}>3.5+ stars</option>
            <option value={4}>4+ stars</option>
            <option value={4.5}>4.5+ stars</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort">Price</label>
          <select
            id="sort"
            value={sortOrder}
            onChange={(e) => handleSortChange(e.target.value as SortOrder)}>
            <option value="none">Default</option>
            <option value="asc">Low → High</option>
            <option value="desc">High → Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};
