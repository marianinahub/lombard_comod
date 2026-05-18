import "./contact.css";

import {
  useState
} from "react";

import {
  FaClock,
  FaPhoneAlt,
  FaShieldAlt,
  FaBolt
} from "react-icons/fa";

import Map from "../map/Map";

export default function Contact() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [loading, setLoading] =
    useState(false);

  const [showToast, setShowToast] =
    useState(false);

  const schedule = {
    0: null,
    1: { open: 9, close: 19 },
    2: { open: 9, close: 19 },
    3: { open: 9, close: 19 },
    4: { open: 9, close: 19 },
    5: { open: 9, close: 19 },
    6: { open: 9, close: 19 },
    7: { open: 9, close: 19 }
  };

  const getWorkStatus = () => {

    const now = new Date();

    const day = now.getDay();

    const hour = now.getHours();

    const today = schedule[day];

    if (!today) {

      return {
        text: "Зачинено",
        sub: "Пн–Нд",
        open: false
      };

    }

    const {
      open,
      close
    } = today;

    if (
      hour >= open &&
      hour < close
    ) {

      return {
        text: "Відкрито",
        sub: `${open}:00–${close}:00`,
        open: true
      };

    }

    return {
      text: "Зачинено",
      sub: `${open}:00–${close}:00`,
      open: false
    };

  };

  const work = getWorkStatus();

  const handleSubmit = async () => {

    if (!name || !phone) return;

    setLoading(true);

    try {

      const TOKEN =
        import.meta.env
          .VITE_TELEGRAM_TOKEN;

      const CHAT_ID =
        import.meta.env
          .VITE_TELEGRAM_CHAT_ID;

      await fetch(
        `https://api.telegram.org/bot${TOKEN}/sendMessage`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json"
          },

          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: `${name} ${phone}`
          })
        }
      );

      setShowToast(true);

      setName("");
      setPhone("");

    } catch {}

    setLoading(false);

    setTimeout(
      () => setShowToast(false),
      2500
    );

  };

  return (

    <section
      className="contact section"
      id="contact"
    >

      <div className="container">

        {/* HEADER */}

        <div className="contact-header fade-in">

          <span className="contact-label">
            Контакти
          </span>

          <h2 className="contact-heading">

            Зв'яжіться
            <span>
              з нами
            </span>

          </h2>

          <p className="contact-subtitle">

            Швидка консультація,
            онлайн оцінка та
            допомога спеціаліста
            всього за кілька хвилин.

          </p>

        </div>

        {/* GRID */}

        <div className="contact-grid">

          {/* MAP */}

          <div className="contact-map">

            <Map />

          </div>

          {/* RIGHT */}

          <div className="contact-side">

            {/* STATUS */}

            <div
              className={`contact-status ${
                work.open
                  ? "open"
                  : "closed"
              }`}
            >

              <div className="status-icon">
                <FaClock />
              </div>

              <div>

                <div className="status-title">
                  {work.text}
                </div>

                <div className="status-time">
                  {work.sub}
                </div>

              </div>

            </div>

            {/* CARD */}

            <div className="contact-card">

              <div className="contact-card-glow"></div>

              <span className="form-badge">
                Онлайн заявка
              </span>

              <h3 className="contact-title">
                Отримати гроші
              </h3>

              <p className="contact-desc">

                Залиште заявку —
                ми передзвонимо
                протягом 5 хвилин.

              </p>

              {/* INPUT */}

              <div className="input-group">

                <label>
                  Ім’я
                </label>

                <input
                  placeholder="Ваше ім’я"
                  value={name}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
                />

              </div>

              {/* PHONE */}

              <div className="input-group">

                <label>
                  Телефон
                </label>

                <input
                  placeholder="+380..."
                  value={phone}
                  onChange={(e) =>
                    setPhone(
                      e.target.value
                        .replace(/\D/g, "")
                        .slice(0, 12)
                    )
                  }
                />

              </div>

              {/* FEATURES */}

              <div className="contact-features">

                <span>
                  <FaBolt />
                  Швидко
                </span>

                <span>
                  <FaShieldAlt />
                  Безпечно
                </span>

                <span>
                  <FaPhoneAlt />
                  Передзвонимо
                </span>

              </div>

              {/* BUTTON */}

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="contact-btn"
              >

                {loading
                  ? "Відправка..."
                  : "Отримати гроші"}

              </button>

            </div>

          </div>

        </div>

      </div>

      {/* TOAST */}

      {showToast && (

        <div className="toast">

          Повідомлення надіслано ✅

        </div>

      )}

    </section>

  );
}