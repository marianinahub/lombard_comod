import { useEffect, useRef, useState } from "react";
import { Music, Music2, Sparkles, X } from "lucide-react";
import "./festive.css";

const melody = [
  [659, .18], [659, .18], [659, .36], [659, .18], [659, .18], [659, .36],
  [659, .18], [784, .18], [523, .24], [587, .12], [659, .58],
  [698, .18], [698, .18], [698, .24], [698, .12], [698, .18], [659, .18],
  [659, .18], [659, .12], [659, .12], [587, .18], [587, .18], [659, .18], [587, .36], [784, .36]
];

export default function FestiveExperience() {
  const [playing, setPlaying] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const audioRef = useRef(null);
  const timersRef = useRef([]);

  const stopMusic = () => {
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current = [];
    if (audioRef.current) {
      audioRef.current.close().catch(() => {});
      audioRef.current = null;
    }
    setPlaying(false);
  };

  const playMusic = async () => {
    stopMusic();
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const context = new AudioContext();
    audioRef.current = context;
    await context.resume();
    setPlaying(true);
    let cursor = context.currentTime + .06;

    melody.forEach(([frequency, duration]) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.0001, cursor);
      gain.gain.exponentialRampToValueAtTime(.11, cursor + .015);
      gain.gain.exponentialRampToValueAtTime(.0001, cursor + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(cursor);
      oscillator.stop(cursor + duration + .02);
      cursor += duration + .045;
    });

    timersRef.current.push(window.setTimeout(stopMusic, Math.max(0, (cursor - context.currentTime + .2) * 1000)));
  };

  useEffect(() => {
    const autoplay = window.setTimeout(() => playMusic().catch(() => setPlaying(false)), 450);
    return () => {
      window.clearTimeout(autoplay);
      timersRef.current.forEach(window.clearTimeout);
      if (audioRef.current) audioRef.current.close().catch(() => {});
    };
  }, []);

  return (
    <>
      <div className="festive-lights" aria-hidden="true" />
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

      <button type="button" className={`festive-music ${playing ? "is-playing" : ""}`} onClick={playing ? stopMusic : playMusic} aria-label={playing ? "Вимкнути Jingle Bells" : "Увімкнути Jingle Bells"} title={playing ? "Вимкнути мелодію" : "Увімкнути Jingle Bells"}>
        {playing ? <Music2 size={20} /> : <Music size={20} />}
        <span>{playing ? "Jingle Bells грає" : "Увімкнути Jingle Bells"}</span>
      </button>
    </>
  );
}
