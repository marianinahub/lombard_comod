import "./reviews.css";

import {
  useState,
  useEffect
} from "react";

export default function Reviews() {

  const defaultReviews = [
    {
      name: "Олена",
      text: "Дуже швидко отримала гроші",
      rating: 5
    },

    {
      name: "Ігор",
      text: "Оцінили дорожче ніж інші",
      rating: 5
    },

    {
      name: "Марія",
      text: "Сервіс на рівні 👍",
      rating: 5
    },

    {
      name: "Андрій",
      text: "Все чесно і без прихованих платежів",
      rating: 5
    },

    {
      name: "Наталія",
      text: "Дуже привітний персонал",
      rating: 5
    },

    {
      name: "Василь",
      text: "Оформили за 10 хвилин",
      rating: 5
    }
  ];

  const [reviews, setReviews] = useState([]);
  const [index, setIndex] = useState(0);

  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  const [hovered, setHovered] = useState(false);

  useEffect(() => {

    const saved =
      localStorage.getItem("reviews");

    setReviews(
      saved
        ? JSON.parse(saved)
        : defaultReviews
    );

  }, []);

  useEffect(() => {

    localStorage.setItem(
      "reviews",
      JSON.stringify(reviews)
    );

  }, [reviews]);

  useEffect(() => {

    if (hovered) return;

    const interval =
      setInterval(() => {

        setIndex((prev) =>
          (prev + 1) % reviews.length
        );

      }, 4000);

    return () =>
      clearInterval(interval);

  }, [reviews, hovered]);

  const avgRating =
    reviews.reduce(
      (acc, r) =>
        acc + r.rating,
      0
    ) / reviews.length || 5;

  const handleAdd = () => {

    if (!name || !text) return;

    const newReview = {
      name,
      text,
      rating
    };

    setReviews([
      newReview,
      ...reviews
    ]);

    setName("");
    setText("");
    setRating(5);

  };

  return (

    <section className="section reviews">

      <div className="container">

        {/* HEADER */}

        <div className="reviews-header fade-in">

          <span className="reviews-label">
            Відгуки клієнтів
          </span>

          <h2 className="reviews-title">

            Нам
            <span>
              довіряють
            </span>

          </h2>

          <p className="reviews-subtitle">

            Тисячі клієнтів уже
            скористались послугами
            ломбарду «Комод».

          </p>

        </div>

        {/* SUMMARY */}

        <div className="reviews-summary">

          <div className="rating-card">

            <div className="big-rating">
              {avgRating.toFixed(1)}
            </div>

            <div>

              <div className="stars">
                {"★".repeat(
                  Math.round(avgRating)
                )}
              </div>

              <p>
                {reviews.length} відгуків
              </p>

            </div>

          </div>

        </div>

        {/* SLIDER */}

        <div
          className="slider"
          onMouseEnter={() =>
            setHovered(true)
          }
          onMouseLeave={() =>
            setHovered(false)
          }
        >

          <div className="slider-window">

            <div
              className="slider-track"
              style={{
                transform:
                  `translateX(-${index * 100}%)`
              }}
            >

              {reviews.map((r, i) => (

                <div
                  key={i}
                  className={`slide-card ${
                    i === index
                      ? "active"
                      : ""
                  }`}
                >

                  {/* GLOW */}

                  <div className="review-glow"></div>

                  {/* AVATAR */}

                  <div className="avatar">
                    {r.name.charAt(0)}
                  </div>

                  {/* STARS */}

                  <div className="stars">
                    {"★".repeat(r.rating)}
                  </div>

                  {/* TEXT */}

                  <p className="review-text">
                    “{r.text}”
                  </p>

                  {/* NAME */}

                  <h4>
                    {r.name}
                  </h4>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* DOTS */}

        <div className="dots">

          {reviews.map((_, i) => (

            <span
              key={i}
              className={
                i === index
                  ? "active"
                  : ""
              }
              onClick={() =>
                setIndex(i)
              }
            />

          ))}

        </div>

        {/* FORM */}

        <div className="review-form">

          <span className="form-label">
            Поділитися враженнями
          </span>

          <h3>
            Залишити відгук
          </h3>

          {/* STARS */}

          <div className="star-select">

            {[1, 2, 3, 4, 5].map((i) => (

              <span
                key={i}
                className={
                  i <= rating
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setRating(i)
                }
              >
                ★
              </span>

            ))}

          </div>

          {/* INPUT */}

          <input
            placeholder="Ваше ім’я"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          {/* TEXTAREA */}

          <textarea
            placeholder="Ваш відгук"
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
          />

          {/* BUTTON */}

          <button
            className="review-btn"
            onClick={handleAdd}
          >
            Додати відгук
          </button>

        </div>

      </div>

    </section>

  );
}