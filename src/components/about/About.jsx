import {
  useEffect,
  useState
} from "react";

import "./about.css";

import kvitna from "../../assets/kvitna.jpg";
import zbaraz from "../../assets/zbaraz.jpg";
import pidvolochisk from "../../assets/pidvolochisk.jpg";

export default function About() {

  const branches = [
    {
      name:
        "м. Тернопіль, вул. 15 Квітня, 9",

      img: kvitna
    },

    {
      name:
        "м. Збараж, м-н І. Франка, 8",

      img: zbaraz
    },

    {
      name:
        "м. Підволочиськ, вул. Шевченка, 4а",

      img: pidvolochisk
    },
  ];

  const [activeImage, setActiveImage] =
    useState(kvitna);

  useEffect(() => {

    const el =
      document.querySelector(".about");

    if (!el) return;

    const observer =
      new IntersectionObserver(

        ([entry]) => {

          if (entry.isIntersecting) {
            el.classList.add("show");
          }

        },

        { threshold: 0.2 }

      );

    observer.observe(el);

  }, []);

  return (

    <section
      id="about"
      className="about section"
    >

      <div className="container">

        {/* HEADER */}

        <div className="about-header fade-in">

          <span className="about-label">
            Про компанію
          </span>

          <h2 className="about-heading">

            Надійний
            <span>
              фінансовий партнер
            </span>

          </h2>

          <p className="about-subtitle">

            Сучасний ломбард із
            чесною оцінкою, швидким
            оформленням та повною
            конфіденційністю.

          </p>

        </div>

        {/* MAIN */}

        <div className="about-inner">

          {/* IMAGE */}

          <div className="about-image-wrap">

            <div className="about-image-card">

              <img
                src={activeImage}
                alt="Ломбард Комод"
                className="about-image"
              />

              {/* FLOAT */}

              <div className="about-floating">

                <strong>
                  5 хв
                </strong>

                <span>
                  середній час оцінки
                </span>

              </div>

            </div>

          </div>

          {/* CONTENT */}

          <div className="about-card">

            <div className="about-badges">

              <span>
                ⚡ Швидко
              </span>

              <span>
                💰 Вигідно
              </span>

              <span>
                🔒 Безпечно
              </span>

              <span>
                ✔ Чесно
              </span>

            </div>

            <h3 className="about-title">
              Гроші під заставу
              без бюрократії
            </h3>

            <p className="about-text">

              Отримайте кошти під
              заставу техніки, золота,
              срібла, авто та інших
              цінних речей лише за
              кілька хвилин.

            </p>

            {/* STATS */}

            <div className="about-stats">

              <div className="stat-card">

                <strong>
                  100%
                </strong>

                <span>
                  конфіденційність
                </span>

              </div>

              <div className="stat-card">

                <strong>
                  0%
                </strong>

                <span>
                  прихованих комісій
                </span>

              </div>

              <div className="stat-card">

                <strong>
                  24/7
                </strong>

                <span>
                  онлайн оцінка
                </span>

              </div>

            </div>

            {/* BUTTON */}

            <a
              href="#calculator"
              className="about-btn"
            >
              Отримати гроші
            </a>

          </div>

        </div>

        {/* BRANCHES */}

        <div className="about-branches">

          <div className="branches-header">

            <span className="branches-label">
              Наші відділення
            </span>

            <h3 className="branches-title">
              Працюємо по Україні
            </h3>

          </div>

          <div className="branches-grid">

            {branches.map((b, i) => (

              <div
                key={i}
                className={`branch-card ${
                  activeImage === b.img
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setActiveImage(b.img)
                }
              >

                <img
                  src={b.img}
                  alt={b.name}
                />

                <div className="branch-overlay">

                  <span>
                    {b.name}
                  </span>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>

  );
}