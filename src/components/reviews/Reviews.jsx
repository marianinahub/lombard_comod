import { CheckCircle2, Quote, Star } from "lucide-react";
import "./reviews.css";

const reviews = [
  { name: "Олена", city: "Тернопіль", service: "Оцінка золота", text: "Оцінили прикрасу швидко, суму й умови пояснили ще до підписання договору." },
  { name: "Ігор", city: "Збараж", service: "Онлайн-оцінка", text: "Зручно, що можна попередньо уточнити суму онлайн і не їхати до відділення дарма." },
  { name: "Марія", city: "Підволочиськ", service: "Консультація", text: "Працівники ввічливі, усе спокійно показали й відповіли на кожне запитання." },
  { name: "Андрій", city: "Тернопіль", service: "Кредит під заставу", text: "У договорі були зрозумілі сума, термін і платежі. Без неприємних сюрпризів." },
  { name: "Наталія", city: "Збараж", service: "Оформлення", text: "Оформлення зайняло небагато часу, відділення чисте, а умови пояснили просто." },
  { name: "Василь", city: "Тернопіль", service: "Оцінка техніки", text: "Оцінку техніки пояснили аргументовано. Рішення отримав швидко й без тиску." }
];

export default function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="reviews-header fade-in">
          <span className="reviews-label">Відгуки клієнтів</span>
          <h2 className="reviews-title">Нам <span>довіряють</span></h2>
          <p className="reviews-subtitle">Клієнти відзначають швидку оцінку, зрозумілі умови та уважне ставлення у відділеннях «Комод».</p>
        </div>

        <div className="reviews-rating-board">
          <div className="rating-score"><strong>5.0</strong><span>{Array.from({ length: 5 }).map((_, index) => <Star key={index} size={18} fill="currentColor" />)}</span></div>
          <div className="rating-copy"><strong>Відмінна оцінка сервісу</strong><span>На основі відгуків наших клієнтів</span></div>
          <div className="rating-points"><span><CheckCircle2 size={17} /> Швидка оцінка</span><span><CheckCircle2 size={17} /> Прозорі умови</span><span><CheckCircle2 size={17} /> Ввічливий сервіс</span></div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={`${review.name}-${review.city}`}>
              <div className="review-card-top"><span className="review-avatar">{review.name[0]}</span><span className="review-stars">★★★★★</span><Quote size={24} /></div>
              <blockquote>“{review.text}”</blockquote>
              <footer><div><strong>{review.name}</strong><span>{review.city}</span></div><span className="review-service">{review.service}</span></footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
