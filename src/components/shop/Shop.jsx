import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Filters from "/src/components/filters/Filters";
import { supabase } from "../../lib/supabase";
import "./shop.css";

export default function Shop() {

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [visible, setVisible] = useState(8);

  const ITEMS_STEP = 8;
  const bottomRef = useRef(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.log(error);
      return;
    }

    setProducts(data);
  };

  let filtered = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  if (category) {
    filtered = filtered.filter(
      (p) => p.category === category
    );
  }

  if (sort) {
    filtered = filtered.filter(
      (p) => p.condition === sort
    );
  }

  const visibleItems = filtered.slice(0, visible);

  return (
    <section id="shop" className="section">

      <div className="container">

        <div className="shop-header fade-in">

  <span className="shop-label">
    Магазин Комод
  </span>

<p className="shop-subtitle">
  Техніка, смартфони, золото, срібло та інші перевірені товари
  з гарантією якості та швидкою відправкою по Україні.
</p>
</div>

        <Filters
          search={search}
          setSearch={(v) => {
            setSearch(v);
            setVisible(8);
          }}
          category={category}
          setCategory={(v) => {
            setCategory(v);
            setVisible(8);
          }}
          sort={sort}
          setSort={(v) => {
            setSort(v);
            setVisible(8);
          }}
        />

        <div className="shop-grid">

          {visibleItems.map((p, i) => (

            <Link
  to={`/product/${p.id}`}
  key={p.id}
  className="product-card fade-in"
  style={{
    animationDelay: `${i * 0.05}s`,
  }}
>
  {/* BADGES */}

  <div className="card-badges">

    <span className="card-badge">
      {p.condition === "used"
        ? "Б/У"
        : "Новий"}
    </span>

    <span className="card-badge blue">

  {p.category === "tech"
    ? "Техніка"
    : p.category === "gold"
    ? "Золото"
    : p.category === "silver"
    ? "Срібло"
    : p.category}

</span>
  </div>

  {/* IMAGE */}

  <Link
    to={`/product/${p.id}`}
    className="img-wrap"
  >

    <img
      src={p.image}
      alt={p.title}
      className="shop-image"
    />

  </Link>

  {/* BODY */}

  <div className="product-body">

    <h3 className="shop-product-title">
      {p.title}
    </h3>

    <div className="card-bottom">

      <div>

        <p className="product-price">
          {p.price.toLocaleString()} грн
        </p>

        <span className="stock-label">
          В наявності
        </span>

      </div>

    </div>

  </div>

</Link>

          ))}

        </div>

        <div
          className="load-more"
          ref={bottomRef}
        >

          {visible < filtered.length && (

            <button
              className="btn btn-primary"
              onClick={() => {

                setVisible(
                  (v) => v + ITEMS_STEP
                );

                setTimeout(() => {
                  bottomRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "end",
                  });
                }, 100);

              }}
            >
              Показати ще
            </button>

          )}

          {visible > ITEMS_STEP && (

            <button
              className="btn btn-outline"
              onClick={() => {

                setVisible(ITEMS_STEP);

                setTimeout(() => {
                  bottomRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "end",
                  });
                }, 100);

              }}
            >
              Згорнути
            </button>

          )}

        </div>

        {filtered.length === 0 && (
          <p
            style={{
              textAlign: "center",
              marginTop: "20px",
            }}
          >
            Нічого не знайдено 😢
          </p>
        )}

      </div>

    </section>
  );
}

