import { useEffect, useRef, useState } from "react";
import { Music, Music2, Sparkles, X } from "lucide-react";
import "./festive.css";

export default function FestiveExperience() {
  const [playing, setPlaying] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [needsSoundPermission, setNeedsSoundPermission] = useState(false);
  const audioRef = useRef(null);

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setPlaying(false);
  };

  const playMusic = async () => {
    if (!audioRef.current) return;
    await audioRef.current.play();
    setPlaying(true);
    setNeedsSoundPermission(false);
  };

  useEffect(() => {
    const audio = new Audio("/audio/jingle-bells.mp3");
    audio.preload = "auto";
    audio.volume = 0.58;
    audio.loop = true;
    audio.addEventListener("play", () => setPlaying(true));
    audio.addEventListener("pause", () => setPlaying(false));
    audioRef.current = audio;

    const autoplay = window.setTimeout(() => {
      audio.play().then(() => {
        setPlaying(true);
        setNeedsSoundPermission(false);
      }).catch(() => {
        setPlaying(false);
        setNeedsSoundPermission(true);
      });
    }, 250);

    return () => {
      window.clearTimeout(autoplay);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  return (
    <>
      <div className="festive-lights" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
      </div>
      <div className="snowfall" aria-hidden="true">
        {Array.from({ length: 28 }, (_, index) => (
          <i
            key={index}
            style={{
              "--snow-left": `${(index * 37) % 100}%`,
              "--snow-size": `${5 + (index % 4) * 2}px`,
              "--snow-duration": `${8 + (index % 7)}s`,
              "--snow-delay": `${index * -0.55}s`,
              "--snow-opacity": 0.35 + (index % 5) * 0.12,
              "--snow-drift": `${index % 2 ? 22 : -20}px`,
            }}
          />
        ))}
      </div>

      {bannerVisible && (
        <aside className="festive-banner" aria-label="Новорічне привітання">
          <Sparkles size={17} />
          <strong>Святковий сезон у «Комоді»</strong>
          <span>Вигідні покупки та теплі подарунки вже чекають на вас</span>
          <button type="button" onClick={() => setBannerVisible(false)} aria-label="Закрити привітання"><X size={17} /></button>
        </aside>
      )}

      {needsSoundPermission && (
        <div className="festive-sound-gate" role="dialog" aria-modal="true" aria-labelledby="festive-sound-title">
          <div className="festive-sound-card">
            <div className="festive-ornament ornament-left" aria-hidden="true" />
            <div className="festive-ornament ornament-right" aria-hidden="true" />
            <div className="festive-card-stars" aria-hidden="true">✦ · ✧ · ✦</div>
            <Sparkles size={30} />
            <strong id="festive-sound-title">Зустрічайте свята з «Комодом»</strong>
            <span>Увімкнути повну пісню Jingle Bells?</span>
            <button type="button" onClick={() => playMusic().catch(() => {})}>
              <Music size={20} /> Увійти з музикою
            </button>
            <button type="button" className="festive-sound-skip" onClick={() => setNeedsSoundPermission(false)}>
              Увійти без музики
            </button>
            <div className="festive-card-footer" aria-hidden="true">❄ &nbsp; Зі святами! &nbsp; ❄</div>
          </div>
        </div>
      )}

      <button type="button" className={`festive-music ${playing ? "is-playing" : ""}`} onClick={playing ? stopMusic : playMusic} aria-label={playing ? "Вимкнути Jingle Bells" : "Увімкнути Jingle Bells"} title={playing ? "Вимкнути мелодію" : "Увімкнути Jingle Bells"}>
        {playing ? <Music2 size={20} /> : <Music size={20} />}
        <span>{playing ? "Jingle Bells грає" : "Увімкнути Jingle Bells"}</span>
      </button>
    </>
  );
}
