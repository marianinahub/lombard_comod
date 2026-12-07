import { ArrowLeft, CheckCircle2, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { products as fallbackProducts } from "../data/products";
import "./product.css";

const categoryLabels = {
  tech: "Техніка",
  gold: "Золото",
  silver: "Срібло",
  auto: "Авто",
  diamond: "Діаманти"
};

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFullDesc, setShowFullDesc] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
      const fallbackProduct = fallbackProducts.find((item) => String(item.id) === String(id));
      setProduct(error ? fallbackProduct || null : data || fallbackProduct || null);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return <section className="product-state"><div className="loader" /><p>Завантажуємо товар…</p></section>;
  }

  if (!product) {
    return <section className="product-state"><h2>Товар не знайдено</h2><p>Можливо, його вже продано або видалено з каталогу.</p><Link to="/#shop" className="product-back"><ArrowLeft size={18} /> До магазину</Link></section>;
  }

  const description = product.description || "Опис товару скоро буде додано. Уточніть характеристики та стан у менеджера.";

  return (
    <section className="section product-shell">
      <div className="product-page">
        <Link to="/#shop" className="product-back product-back-top"><ArrowLeft size={18} /> Назад до магазину</Link>

        <div className="product-layout">
          <div className="product-gallery-panel">
            <div className="product-image-frame">
              <img src={product.image} alt={product.title} className="product-main-image" />
              <div className="product-image-badges">
                <span>{product.condition === "used" ? "Вживаний" : "Новий"}</span>
                <span>{categoryLabels[product.category] || product.category}</span>
              </div>
            </div>
            <div className="product-trust-row">
              <span><ShieldCheck size={18} /> Перевірено</span>
              <span><CheckCircle2 size={18} /> В наявності</span>
            </div>
          </div>

          <article className="product-detail-panel">
            <span className="product-kicker">Магазин Комод</span>
            <h1 className="product-title">{product.title}</h1>

            <div className="product-price-panel">
              <span>Ціна товару</span>
              <strong>{product.price == null ? "Ціну уточнюйте" : `${Number(product.price).toLocaleString("uk-UA")} грн`}</strong>
              <small>Актуальну наявність підтвердить менеджер</small>
            </div>

            <div className="product-description-card">
              <h2>Опис товару</h2>
              <p className={showFullDesc ? "expanded" : ""}>{description}</p>
              {description.length > 180 && <button type="button" className="toggle-desc" onClick={() => setShowFullDesc((value) => !value)}>{showFullDesc ? "Згорнути" : "Показати більше"}</button>}
            </div>

            <div className="product-location-note"><MapPin size={19} /><div><strong>Перегляд у відділенні</strong><span>Уточніть адресу та зручний час у менеджера</span></div></div>

            <a href="https://t.me/+380636121217" target="_blank" rel="noreferrer" className="buy-btn"><MessageCircle size={20} /> Написати в Telegram</a>
            <p className="product-note">Менеджер підтвердить наявність, стан товару та спосіб отримання.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
