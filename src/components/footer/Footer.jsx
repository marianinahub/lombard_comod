import "./footer.css";

import logo from "/src/assets/logo.svg";

import {
  FaPhone,
  FaTelegram,
  FaClock,
  FaViber,
  FaInstagram,
  FaFacebookF,
  FaShieldAlt,
  FaBolt
} from "react-icons/fa";

export default function Footer() {

  return (

    <footer className="footer">

      {/* GLOW */}

      <div className="footer-glow"></div>

      <div className="container">

        {/* TOP */}

        <div className="footer-top">

          {/* BRAND */}

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
            >

              <img
                src={logo}
                alt="КОМОД"
              />

            </a>

            <p className="footer-text">

              Сучасний ломбард із
              чесною оцінкою,
              швидким оформленням
              та безпечними умовами.

            </p>

            {/* BADGES */}

            <div className="footer-badges">

              <span>
                <FaBolt />
                Швидко
              </span>

              <span>
                <FaShieldAlt />
                Безпечно
              </span>

            </div>

          </div>

          {/* NAV */}

          <div className="footer-column">

            <span className="footer-title">
              Навігація
            </span>

            <div className="footer-links">

              <a href="#services">
                Послуги
              </a>

              <a href="#about">
                Про нас
              </a>

              <a href="#calculator">
                Калькулятор
              </a>

              <a href="#shop">
                Магазин
              </a>

              <a href="#contact">
                Контакти
              </a>

            </div>

          </div>

          {/* CONTACT */}

          <div className="footer-column">

            <span className="footer-title">
              Контакти
            </span>

            <div className="footer-contacts">

              <a
                href="tel:+380636121217"
                className="footer-contact"
              >

                <FaPhone />

                <span>
                  +380 63 612 12 17
                </span>

              </a>

              <div className="footer-contact">

                <FaClock />

                <span>
                  Щодня 09:00–19:00
                </span>

              </div>

            </div>

          </div>

          {/* SOCIALS */}

          <div className="footer-column">

            <span className="footer-title">
              Соцмережі
            </span>

            <div className="footer-socials">

              <a
                href="viber://chat?number=%2B380962697569"
                data-name="Viber"
              >
                <FaViber />
              </a>

              <a
                href="https://t.me/mariianina"
                target="_blank"
                rel="noreferrer"
                data-name="Telegram"
              >
                <FaTelegram />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                data-name="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                data-name="Facebook"
              >
                <FaFacebookF />
              </a>

            </div>

          </div>

        </div>

        {/* BOTTOM */}

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()}
            Ломбард «Комод».
            Всі права захищені.
          </span>

          <span>
            Made with ❤️ in Ukraine
          </span>

        </div>

      </div>

    </footer>

  );
}