import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./product.css";

export default function ProductPage() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFullDesc, setShowFullDesc] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {

    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      console.log(error);
      setLoading(false);
      return;
    }

    setProduct(data);
    setLoading(false);

  };

  if (loading) {
    return (
      <section className="product-page loading-page">
        <div className="loader" />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="product-page loading-page">
        <h2>Товар не знайдено 😢</h2>
      </section>
    );
  }

  return (

    <section className="section">

      <div className="product-page">

        {/* IMAGE */}

        <div className="gallery">

          <div className="main-image">

            <img
              src={product.image}
              alt={product.title}
              className="product-main-image"
            />

          </div>

        </div>

        {/* INFO */}

        <div className="product-info">

          {/* BADGES */}

          <div className="product-badges">

            <div className="product-badge">
              {product.condition === "used"
                ? "Б/У"
                : "Новий"}
            </div>

            <div className="product-badge">
              {product.category}
            </div>

            <div className="product-badge green-badge">
              В наявності
            </div>

          </div>

          {/* TITLE */}

          <h1 className="product-title">
            {product.title}
          </h1>

          {/* PRICE */}

          <div className="price-block">

            <span className="price-big">
              {product.price.toLocaleString()} грн
            </span>

            <span className="price-note">
              Ціна може змінюватися залежно від стану товару
            </span>

          </div>

          {/* DESCRIPTION */}

          <div className="product-description-card">

            <h3 className="desc-title">
              Опис товару
            </h3>

           <div className="description-wrapper">

  <p className={`product-desc ${showFullDesc ? "expanded" : ""}`}>
    {product.description ||
      "Опис товару скоро буде додано."}
  </p>

  {product.description?.length > 180 && (
    <button
      className="toggle-desc"
      onClick={() =>
        setShowFullDesc(!showFullDesc)
      }
    >
      {showFullDesc
        ? "Згорнути"
        : "Показати більше"}
    </button>
  )}

</div>

          </div>

                    {/* BUTTONS */}

          <div className="product-actions">

            <a
              href="https://t.me/"
              target="_blank"
              rel="noreferrer"
              className="buy-btn"
            >
              Написати в Telegram
            </a>

          </div>

          {/* TRUST BLOCK */}

          <div className="trust">

            <div>
              ✅ Перевірений товар
            </div>

            <div>
              🚚 Швидка відправка по Україні
            </div>

            <div>
              🔒 Гарантія безпеки покупки
            </div>

          </div>

          {/* BACK */}

          <Link
            to="/"
            className="back-link"
          >
            ← Назад до магазину
          </Link>

        </div>

      </div>

    </section>

  );
}