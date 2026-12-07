import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, RefreshCw, TicketPercent } from "lucide-react";
import Filters from "/src/components/filters/Filters";
import { supabase } from "../../lib/supabase";
import { products as fallbackProducts } from "../data/products";
import "./shop.css";

const categoryLabels = { tech: "Техніка", gold: "Золото", silver: "Срібло" };
const conditionLabels = { used: "Вживаний", new: "Новий" };
const ITEMS_STEP = 8;

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [condition, setCondition] = useState("");
  const [order, setOrder] = useState("newest");
  const [visible, setVisible] = useState(ITEMS_STEP);
  const [status, setStatus] = useState("loading");
  const [codeCopied, setCodeCopied] = useState(false);
  const bottomRef = useRef(null);

  const fetchProducts = async () => {
    setStatus("loading");
    const { data, error } = await supabase.from("products").select("*").order("id", { ascending: false });
    if (error) {
      setProducts(fallbackProducts);
      setStatus("ready");
      return;
    }
    const localTitles = new Set(fallbackProducts.map((product) => product.title.trim().toLocaleLowerCase("uk-UA")));
    const remoteProducts = (data || []).filter(
      (product) => !localTitles.has(product.title?.trim().toLocaleLowerCase("uk-UA")),
    );
    setProducts([...fallbackProducts, ...remoteProducts]);
    setStatus("ready");
  };

  useEffect(() => { fetchProducts(); }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("uk-UA");
    const result = products.filter((product) => {
      const matchesSearch = !query || product.title?.toLocaleLowerCase("uk-UA").includes(query);
      return matchesSearch && (!category || product.category === category) && (!condition || product.condition === condition);
    });
    return [...result].sort((a, b) => {
      if (order === "price-asc") return Number(a.price || 0) - Number(b.price || 0);
      if (order === "price-desc") return Number(b.price || 0) - Number(a.price || 0);
      return 0;
    });
  }, [products, search, category, condition, order]);

  const updateFilter = (setter) => (value) => { setter(value); setVisible(ITEMS_STEP); };
  const clearFilters = () => {
    setSearch(""); setCategory(""); setCondition(""); setOrder("newest"); setVisible(ITEMS_STEP);
  };
  const hasActiveFilters = Boolean(search || category || condition || order !== "newest");
  const copyPromoCode = async () => {
    await navigator.clipboard.writeText("KOMOD50");
    setCodeCopied(true);
    window.setTimeout(() => setCodeCopied(false), 1800);
  };

  return (
    <section id="shop" className="section shop-section">
      <div className="container">
        <div className="shop-hero-panel fade-in">
          <div className="shop-header">
            <span className="shop-label">Магазин Комод</span>
            <h2 className="shop-title">Перевірені товари <span>в наявності</span></h2>
            <p className="shop-subtitle">Техніка та ювелірні вироби, які можна переглянути у відділенні. Перевірте наявність онлайн і забронюйте товар телефоном.</p>
          </div>
        </div>

        <div className="shop-promo-board">
          <div className="promo-icon" aria-hidden="true"><TicketPercent size={28} /></div>
          <div className="promo-copy">
            <span>Спеціальна пропозиція</span>
            <strong>Знижка до 50%</strong>
            <p>Покажіть промокод консультанту під час покупки.</p>
          </div>
          <button type="button" className="promo-code" onClick={copyPromoCode} aria-label="Скопіювати промокод KOMOD50">
            <span>Промокод</span>
            <strong>KOMOD50</strong>
            {codeCopied ? <Check size={19} /> : <Copy size={19} />}
          </button>
        </div>

        <div className="shop-toolbar">
          <Filters search={search} setSearch={updateFilter(setSearch)} category={category} setCategory={updateFilter(setCategory)} condition={condition} setCondition={updateFilter(setCondition)} order={order} setOrder={updateFilter(setOrder)} onClear={clearFilters} hasActiveFilters={hasActiveFilters} />
          <div className="shop-count" aria-live="polite"><span>{filtered.length}</span> товарів</div>
        </div>

        {status === "loading" && (
          <div className="shop-grid" aria-label="Завантаження товарів">
            {Array.from({ length: 8 }).map((_, index) => <div className="product-card product-skeleton" key={index} aria-hidden="true"><div /><span /><span /></div>)}
          </div>
        )}

        {status === "error" && (
          <div className="shop-empty" role="alert"><strong>Не вдалося завантажити каталог</strong><p>Перевірте з’єднання та спробуйте ще раз.</p><button type="button" className="btn btn-primary" onClick={fetchProducts}><RefreshCw size={18} /> Оновити каталог</button></div>
        )}

        {status === "ready" && filtered.length > 0 && (
          <div className="shop-grid">
            {filtered.slice(0, visible).map((product) => (
              <Link to={`/product/${product.id}`} key={product.id} className="product-card fade-in">
                <div className="card-badges"><span className="card-badge condition-badge">{conditionLabels[product.condition] || "В наявності"}</span><span className="card-badge blue category-badge">{categoryLabels[product.category] || product.category}</span></div>
                <div className="img-wrap"><img src={product.image} alt={product.title} className="shop-image" loading="lazy" /></div>
                <div className="product-body">
                  <h3 className="shop-product-title">{product.title}</h3>
                  <div className="product-result">
                    <span className="stock-label">В наявності</span>
                    <p className="product-price">{product.price == null ? "Ціну уточнюйте" : `${Number(product.price).toLocaleString("uk-UA")} грн`}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {status === "ready" && filtered.length === 0 && (
          <div className="shop-empty"><strong>За цими параметрами товарів немає</strong><p>Спробуйте іншу назву, категорію або стан.</p><button type="button" className="btn btn-primary" onClick={clearFilters}>Показати всі товари</button></div>
        )}

        {status === "ready" && filtered.length > 0 && (
          <div className="load-more" ref={bottomRef}>{visible < filtered.length && <button className="btn btn-primary" onClick={() => setVisible((value) => value + ITEMS_STEP)}>Показати ще <span>{Math.min(ITEMS_STEP, filtered.length - visible)}</span></button>}{visible > ITEMS_STEP && <button className="btn btn-outline" onClick={() => { setVisible(ITEMS_STEP); document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }); }}>Згорнути</button>}</div>
        )}
      </div>
    </section>
  );
}
