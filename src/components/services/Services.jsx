import { ArrowRight, Car, Gem, Laptop, Smartphone, Watch, Wrench } from "lucide-react";
import "./services.css";

const services = [
  { icon: Gem, title: "Золото та срібло", text: "Оцінюємо прикраси за пробою, вагою та станом виробу.", note: "Оцінка від 5 хв" },
  { icon: Gem, title: "Діаманти", text: "Попередня онлайн-оцінка та точна перевірка спеціалістом.", note: "Експертна перевірка" },
  { icon: Laptop, title: "Техніка", text: "Ноутбуки, планшети, консолі та інша справна електроніка.", note: "Швидке рішення" },
  { icon: Smartphone, title: "Смартфони", text: "Враховуємо модель, стан, комплектність і актуальний попит.", note: "Популярні моделі" },
  { icon: Car, title: "Автоломбард", text: "Індивідуальні умови після огляду авто та документів.", note: "Персональні умови" },
  { icon: Wrench, title: "Інше майно", text: "Годинники, інструменти та інші речі з ринковою цінністю.", note: "Уточніть у менеджера" }
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="services-header fade-in">
          <span className="services-label">Наші послуги</span>
          <h2 className="services-title">Фінансова допомога <span>під заставу</span></h2>
          <p className="services-subtitle">Оберіть тип майна, дізнайтеся попередню суму онлайн і отримайте фінальні умови після огляду спеціаліста.</p>
        </div>

        <div className="services-grid">
          {services.map(({ icon: Icon, title, text, note }, index) => (
            <a href="#calculator" className="service-card" key={title}>
              <div className="service-card-head">
                <span className="icon-box"><Icon size={25} /></span>
                <span className="service-index">0{index + 1}</span>
              </div>
              <div className="service-content"><h3>{title}</h3><p>{text}</p></div>
              <div className="service-card-foot"><span>{note}</span><ArrowRight size={19} /></div>
            </a>
          ))}
        </div>

        <div className="services-cta">
          <div><Watch size={24} /><span><strong>Попередня оцінка онлайн</strong><small>Розрахуйте орієнтовну суму за кілька хвилин</small></span></div>
          <a href="#calculator">Перейти до калькулятора <ArrowRight size={18} /></a>
        </div>
      </div>
    </section>
  );
}
