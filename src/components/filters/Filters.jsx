import { Search, SlidersHorizontal, X } from "lucide-react";
import "./filters.css";

export default function Filters({
  search,
  setSearch,
  category,
  setCategory,
  condition,
  setCondition,
  order,
  setOrder,
  onClear,
  hasActiveFilters
}) {
  return (
    <div className="filters" aria-label="Фільтри каталогу">
      <label className="filter-field filter-search">
        <span className="sr-only">Пошук товару</span>
        <Search size={19} aria-hidden="true" />
        <input
          className="input"
          type="search"
          placeholder="Що ви шукаєте?"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>

      <label className="filter-field">
        <span className="sr-only">Категорія</span>
        <SlidersHorizontal size={18} aria-hidden="true" />
        <select className="input" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">Усі категорії</option>
          <option value="tech">Техніка</option>
          <option value="gold">Золото</option>
          <option value="silver">Срібло</option>
        </select>
      </label>

      <label className="filter-field">
        <span className="sr-only">Стан товару</span>
        <select className="input" value={condition} onChange={(event) => setCondition(event.target.value)}>
          <option value="">Будь-який стан</option>
          <option value="used">Вживаний</option>
          <option value="new">Новий</option>
        </select>
      </label>

      <label className="filter-field">
        <span className="sr-only">Сортування</span>
        <select className="input" value={order} onChange={(event) => setOrder(event.target.value)}>
          <option value="newest">Спочатку нові</option>
          <option value="price-asc">Ціна: від нижчої</option>
          <option value="price-desc">Ціна: від вищої</option>
        </select>
      </label>

      {hasActiveFilters && (
        <button className="filter-clear" type="button" onClick={onClear}>
          <X size={17} aria-hidden="true" />
          Скинути
        </button>
      )}
    </div>
  );
}
