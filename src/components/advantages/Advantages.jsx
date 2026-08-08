import "./advantages.css";

import {
  FaBolt,
  FaUserShield,
  FaClock,
  FaCheckCircle,
  FaGem,
  FaPercent
} from "react-icons/fa";

import {
  useEffect,
  useRef
} from "react";

export default function WhyUs() {

  const refs = useRef([]);

  const items = [
    {
      icon: <FaBolt />,
      number: 5,
      suffix: " хв",
      title: "Попередня оцінка",
      text: "Підкажемо орієнтовну суму ще до візиту у відділення"
    },

    {
      icon: <FaUserShield />,
      number: 0,
      suffix: " довідок",
      title: "Без зайвих документів",
      text: "Для оформлення потрібні предмет застави та документи особи"
    },

    {
      icon: <FaClock />,
      number: 10,
      suffix: " хв",
      title: "Швидке оформлення",
      text: "Суму, термін і відсотки фіксуємо у договорі"
    },

    {
      icon: <FaCheckCircle />,
      number: 5,
      suffix: " відділення",
      title: "Поруч із вами",
      text: "Працюємо у Тернополі, Збаражі та Підволочиську"
    },

    {
      icon: <FaGem />,
      number: 1,
      suffix: " експерт",
      title: "Оцінка спеціалістом",
      text: "Дорогоцінності та техніку перевіряє відповідальний працівник"
    },

    {
      icon: <FaPercent />,
      number: 0,
      suffix: " прихованих платежів",
      title: "Прозорі умови",
      text: "Усі платежі пояснюємо до підписання договору"
    }
  ];

  /* ANIMATION */

  useEffect(() => {

    const cards =
      document.querySelectorAll(".why-card");

    const observer =
      new IntersectionObserver(

        (entries) => {

          entries.forEach((entry, index) => {

            if (entry.isIntersecting) {

              setTimeout(() => {

                entry.target.classList.add("show");

              }, index * 120);

            }

          });

        },

        { threshold: 0.2 }

      );

    cards.forEach((card) =>
      observer.observe(card)
    );

  }, []);

  /* COUNTER */

  useEffect(() => {

    refs.current.forEach((el, i) => {

      let start = 0;

      const end = items[i].number;

      const duration = 1000;

      const step =
        end / (duration / 16);

      const counter = () => {

        start += step;

        if (start < end) {

          el.textContent =
            Math.floor(start);

          requestAnimationFrame(counter);

        } else {

          el.textContent = end;

        }

      };

      counter();

    });

  }, []);

  return (

    <section className="section why-us">

      <div className="container">

        {/* HEADER */}

        <div className="why-header fade-in">

          <span className="why-label">
            Наші переваги
          </span>

          <h2 className="why-title">

            Чому
            <span>
              обирають нас
            </span>

          </h2>

          <p className="why-subtitle">

            Показуємо умови до оформлення,
            відповідаємо на питання і працюємо
            з майном відповідально.

          </p>

        </div>

        {/* GRID */}

        <div className="why-grid">

          {items.map((item, i) => (

            <div
              key={i}
              className="why-card"
            >

              {/* GLOW */}

              <div className="why-glow"></div>

              {/* ICON */}

              <div className="why-icon">
                {item.icon}
              </div>

              {/* NUMBER */}

              <div className="why-number">

                <span
                  ref={(el) =>
                    (refs.current[i] = el)
                  }
                >
                  0
                </span>

                {item.suffix}

              </div>

              {/* TITLE */}

              <h3>
                {item.title}
              </h3>

              {/* TEXT */}

              <p>
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}
