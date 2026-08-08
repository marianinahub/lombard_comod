import { Clock3, MapPin, MessageCircle, Navigation, Phone, ShieldCheck } from "lucide-react";
import Map from "../map/Map";
import { branches } from "../data/branches";
import "./contact.css";

export default function Contact() {
  const hour = new Date().getHours();
  const isOpen = hour >= 9 && hour < 19;

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-header fade-in">
          <span className="contact-label">Контакти</span>
          <h2 className="contact-heading">Завжди <span>на зв’язку</span></h2>
          <p className="contact-subtitle">Зателефонуйте або напишіть — допоможемо з оцінкою та підкажемо найближче відділення.</p>
        </div>

        <div className="contact-layout">
          <div className="contact-map-panel">
            <Map />
            <div className="map-caption"><Navigation size={19} /><span><strong>5 відділень</strong><small>у Тернопільській області</small></span></div>
          </div>

          <div className="contact-info-panel">
            <div className={`contact-work-status ${isOpen ? "open" : "closed"}`}>
              <Clock3 size={22} />
              <div><span>{isOpen ? "Зараз відкрито" : "Зараз зачинено"}</span><strong>Щодня, 09:00–19:00</strong></div>
              <i aria-hidden="true" />
            </div>

            <div className="contact-primary-actions">
              <a href="tel:+380636121217"><span className="contact-action-icon"><Phone size={23} /></span><span><small>Зателефонувати</small><strong>+38 063 612 12 17</strong></span></a>
              <a href="https://t.me/+380636121217" target="_blank" rel="noreferrer"><span className="contact-action-icon"><MessageCircle size={23} /></span><span><small>Написати онлайн</small><strong>Telegram · 063 612 12 17</strong></span></a>
            </div>

            <div className="contact-branches">
              <div className="contact-branches-head"><strong>Наші адреси</strong><span><ShieldCheck size={16} /> Консультація безкоштовна</span></div>
              {branches.map((branch, index) => (
                <div className="contact-branch" key={branch.city}><span>{String(index + 1).padStart(2, "0")}</span><MapPin size={18} /><div><strong>{branch.city}</strong><small>{branch.address}</small></div></div>
              ))}
            </div>

            <p className="contact-note">Перед візитом уточніть наявність потрібного спеціаліста телефоном.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
