import "./services.css";

import {
  FaGem,
  FaLaptop,
  FaCar,
  FaMobileAlt,
  FaTools,
} from "react-icons/fa";

import { FaRing } from "react-icons/fa6";

import { useEffect } from "react";

export default function Services() {

  const items = [
    {
      icon: <FaRing />,
      title: "Золото та срібло",
      text: "Кредит під заставу ювелірних виробів за вигідною оцінкою"
    },

    {
      icon: <FaGem />,
      title: "Діаманти",
      text: "Професійна оцінка діамантів та дорогоцінного каміння"
    },

    {
      icon: <FaLaptop />,
      title: "Техніка",
      text: "Ноутбуки, смартфони та електроніка"
    },

    {
      icon: <FaMobileAlt />,
      title: "Смартфони",
      text: "Швидка оцінка сучасних гаджетів"
    },

    {
      icon: <FaCar />,
      title: "Авто",
      text: "Кредит під заставу автомобіля"
    },

    {
      icon: <FaTools />,
      title: "Інше майно",
      text: "Розглядаємо різні цінні речі"
    }
  ];

  useEffect(() => {

    const cards =
      document.querySelectorAll(".service-card");

    const observer =
      new IntersectionObserver(

        (entries) => {

          entries.forEach((entry, i) => {

            if (entry.isIntersecting) {

              setTimeout(() => {

                entry.target.classList.add("show");

              }, i * 100);

            }

          });

        },

        { threshold: 0.2 }

      );

    cards.forEach((card) =>
      observer.observe(card)
    );

  }, []);

  return (

    <section
      id="services"
      className="section services"
    >

      <div className="container">

        {/* HEADER */}

        <div className="services-header fade-in">

          <span className="services-label">
            Наші послуги
          </span>

          <h2 className="services-title">

            Кредит
            <span>
              під заставу
            </span>

          </h2>

          <p className="services-subtitle">

            Швидка оцінка майна,
            чесні умови та безпечні
            угоди для кожного клієнта.

          </p>

        </div>

        {/* GRID */}

        <div className="services-grid">

          {items.map((item, i) => (

            <div
              key={i}
              className="service-card"
            >

              {/* ICON */}

              <div className="icon-box">
                {item.icon}
              </div>

              {/* CONTENT */}

              <div className="service-content">

                <h3>
                  {item.title}
                </h3>

                <p>
                  {item.text}
                </p>

              </div>

              {/* GLOW */}

              <div className="card-glow"></div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}