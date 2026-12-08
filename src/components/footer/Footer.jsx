import { ArrowRight, Clock3, CreditCard, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import logo from "/src/assets/logo.svg";
import { branches } from "../data/branches";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <div><span className="footer-cta-icon"><ShieldCheck size={26} /></span><span><strong>Потрібна швидка оцінка?</strong><small>Розрахуйте орієнтовну суму онлайн</small></span></div>
          <a href="#calculator">Перейти до калькулятора <ArrowRight size={18} /></a>
        </div>

        <div className="footer-festive-note" aria-label="Новорічне привітання">
          <span>❄</span><Sparkles size={16} /><strong>Зі святами та Новим роком!</strong><Sparkles size={16} /><span>❄</span>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo"><img src={logo} alt="Ломбард Комод" /></a>
            <p>Чесна оцінка, зрозумілі умови та швидке оформлення у п’яти відділеннях Тернопільської області.</p>
            <div className="footer-status"><span /><strong>Працюємо щодня</strong><small>09:00–19:00</small></div>
          </div>

          <nav className="footer-column" aria-label="Навігація у футері">
            <strong className="footer-title">Навігація</strong>
            <div className="footer-links"><a href="#calculator">Калькулятор</a><a href="#shop">Магазин</a><a href="#services">Послуги</a><a href="#about">Про компанію</a><a href="#contact">Контакти</a></div>
          </nav>

          <div className="footer-column">
            <strong className="footer-title">Зв’язатися</strong>
            <div className="footer-contact-list">
              <a href="tel:+380636121217"><Phone size={18} /><span><small>Телефон</small><strong>+38 063 612 12 17</strong></span></a>
              <a href="https://t.me/+380636121217" target="_blank" rel="noreferrer"><MessageCircle size={18} /><span><small>Telegram</small><strong>063 612 12 17</strong></span></a>
              <a href="https://web.pawnexpert.com.ua:8011/#/pay/0179170615" target="_blank" rel="noreferrer"><CreditCard size={18} /><span><small>Онлайн</small><strong>Оплата договору</strong></span></a>
            </div>
          </div>

          <div className="footer-column footer-branches">
            <div className="footer-title-row"><strong className="footer-title">Наші відділення</strong><span>{branches.length}</span></div>
            <div className="footer-branch-list">
              {branches.map((branch) => <a href="#contact" key={`${branch.city}-${branch.address}`}><MapPin size={14} /><span><strong>{branch.city}</strong><small>{branch.address}</small></span></a>)}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ломбард «Комод». Усі права захищені.</span>
          <span><Clock3 size={14} /> Остаточну оцінку та умови підтверджує спеціаліст.</span>
        </div>
      </div>
    </footer>
  );
}
