import { useEffect, useRef, useState } from "react";
import { CreditCard, Menu, Phone, X } from "lucide-react";
import logo from "/src/assets/logo.svg";
import "./header.css";

const links = [
  { id: "calculator", label: "Калькулятор" },
  { id: "shop", label: "Магазин" },
  { id: "services", label: "Послуги" },
  { id: "about", label: "Про компанію" },
  { id: "reviews", label: "Відгуки" },
  { id: "contact", label: "Контакти" }
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hide, setHide] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [open]);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 10);
      setHide(current > lastScroll.current && current > 120);
      lastScroll.current = current;

      for (const { id } of links) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.offsetTop - 130;
        if (current >= top && current < top + element.offsetHeight) setActive(id);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setOpen(false);
  const sectionHref = (id) => `/#${id}`;

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""} ${hide ? "hide" : ""}`}>
        <div className="container header-inner">
          <a href="/#home" className="logo-link" aria-label="Ломбард Комод — головна"><img src={logo} alt="Ломбард Комод" className="logo" /></a>

          <nav className="nav" aria-label="Основна навігація">
            {links.map((link) => <a href={sectionHref(link.id)} className={active === link.id ? "active" : ""} key={link.id}>{link.label}</a>)}
          </nav>

          <div className="header-actions">
            <a href="https://web.pawnexpert.com.ua:8011/#/pay/0179170615" target="_blank" rel="noopener noreferrer" className="header-pay-link"><CreditCard size={18} /> Оплата договору</a>
            <a href="tel:+380636121217" className="header-call-link"><Phone size={18} /> +38 063 612 12 17</a>
            <a href={sectionHref("calculator")} className="header-estimate-link">Оцінити онлайн</a>
          </div>

          <button className={`burger ${open ? "open" : ""}`} onClick={() => setOpen((value) => !value)} aria-label={open ? "Закрити меню" : "Відкрити меню"} aria-expanded={open}>{open ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "active" : ""}`}>
        <div className="mobile-content">
          <div className="mobile-menu-head"><img src={logo} alt="Ломбард Комод" /><button className="close-btn" onClick={closeMenu} aria-label="Закрити меню"><X size={24} /></button></div>
          <div className="mobile-status"><span>Працюємо щодня, 09:00–19:00</span><strong>Консультація та оцінка онлайн</strong></div>
          {links.map((link) => <a href={sectionHref(link.id)} onClick={closeMenu} className={active === link.id ? "active" : ""} key={link.id}>{link.label}</a>)}
          <div className="mobile-buttons">
            <a href={sectionHref("calculator")} className="btn btn-primary" onClick={closeMenu}>Оцінити онлайн</a>
            <a href="https://web.pawnexpert.com.ua:8011/#/pay/0179170615" target="_blank" rel="noopener noreferrer" className="btn btn-glass" onClick={closeMenu}>Оплата договору</a>
            <a href="tel:+380636121217" className="btn btn-call" onClick={closeMenu}><Phone size={18} /> Подзвонити</a>
          </div>
        </div>
      </div>
    </>
  );
}
