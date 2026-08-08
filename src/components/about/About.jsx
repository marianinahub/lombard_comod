import { ArrowRight, Building2, Clock3, FileCheck2, MapPin, ShieldCheck } from "lucide-react";
import { useState } from "react";
import kvitna from "../../assets/kvitna.jpg";
import zbaraz from "../../assets/zbaraz.jpg";
import pidvolochisk from "../../assets/pidvolochisk.jpg";
import { branches } from "../data/branches";
import "./about.css";

const branchImages = { Тернопіль: kvitna, Збараж: zbaraz, Підволочиськ: pidvolochisk };

export default function About() {
  const [activeBranch, setActiveBranch] = useState(0);
  const branch = branches[activeBranch];

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about-header fade-in">
          <span className="about-label">Про компанію</span>
          <h2 className="about-heading">Надійний <span>фінансовий партнер</span></h2>
          <p className="about-subtitle">Пояснюємо оцінку, фіксуємо умови в договорі та дбайливо зберігаємо ваше майно.</p>
        </div>

        <div className="about-main-card">
          <div className="about-visual">
            <img src={branchImages[branch.city]} alt={`Відділення Комод: ${branch.city}, ${branch.address}`} className="about-image" loading="lazy" />
            <div className="about-location"><MapPin size={19} /><span><strong>{branch.city}</strong>{branch.address}</span></div>
          </div>

          <div className="about-content">
            <span className="about-kicker">Комод поруч із вами</span>
            <h3>Гроші під заставу без зайвої бюрократії</h3>
            <p>Приймаємо золото, срібло, техніку, діаманти, авто та інше майно. Попередню суму можна розрахувати онлайн, а фінальну оцінку підтверджує спеціаліст.</p>

            <div className="about-promises">
              <span><Clock3 size={19} /><strong>Швидко</strong><small>оцінка від 5 хвилин</small></span>
              <span><FileCheck2 size={19} /><strong>Прозоро</strong><small>умови в договорі</small></span>
              <span><ShieldCheck size={19} /><strong>Безпечно</strong><small>відповідальне зберігання</small></span>
            </div>

            <div className="about-actions">
              <a href="#calculator" className="about-btn">Розрахувати суму <ArrowRight size={18} /></a>
              <a href="#contact" className="about-contact-link">Знайти відділення</a>
            </div>
          </div>
        </div>

        <div className="about-branches">
          <div className="branches-heading"><span><Building2 size={20} /> Наші відділення</span><strong>5 відділень у 3 містах</strong></div>
          <div className="branches-grid">
            {branches.map((item, index) => (
              <button type="button" key={item.city} className={`branch-card ${activeBranch === index ? "active" : ""}`} onClick={() => setActiveBranch(index)} aria-pressed={activeBranch === index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{item.city}</strong><small>{item.address}</small></div>
                <ArrowRight size={18} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
