import heroImg from "../../assets/hero-tech.png";

import {
  ShieldCheck,
  Zap,
  Percent,
  Lock,
} from "lucide-react";

import "./hero.css";

export default function Hero() {

  return (

    <section className="hero">

      <div className="hero-container">

        <div className="hero-main">

          {/* LEFT */}

          <div className="hero-content">

            <div className="hero-badge">
              Ломбард • Комісійний магазин
            </div>

            <h1 className="hero-title">

              КОМОД

              <span>
                НАВІТЬ БІЛЬШЕ,
              </span>

              НІЖ ОЧІКУЄШ

            </h1>

            <p className="hero-subtitle">

              Кредит під заставу техніки та золота.
              Швидка оцінка, чесні умови та
              максимальна безпека.

            </p>

            {/* BUTTONS */}

            <div className="hero-actions">

              <a
                href="#calculator"
                className="hero-btn primary"
              >
                Оцінити онлайн
              </a>

              <a
                href="#shop"
                className="hero-btn glass"
              >
                Перейти в магазин
              </a>

            </div>

          </div>

          {/* RIGHT */}

          <div className="hero-image-wrap">

            <div className="hero-image-card">

              <img
                src={heroImg}
                alt="Комод"
                className="hero-image"
              />

            </div>

          </div>

        </div>

        {/* FEATURES */}

        <div className="hero-features">

          <Feature
            icon={<ShieldCheck />}
            title="Надійно"
            text="Ваші речі під захистом"
          />

          <Feature
            icon={<Zap />}
            title="Швидко"
            text="Оцінка за 5–15 хв"
          />

          <Feature
            icon={<Percent />}
            title="Вигідно"
            text="Найкращі умови"
          />

          <Feature
            icon={<Lock />}
            title="Безпечно"
            text="Чесні умови"
          />

        </div>

      </div>

    </section>

  );
}

function Feature({
  icon,
  title,
  text,
}) {

  return (

    <div className="hero-feature">

      <div className="feature-icon">
        {icon}
      </div>

      <div>

        <div className="feature-title">
          {title}
        </div>

        <div className="feature-text">
          {text}
        </div>

      </div>

    </div>

  );
}