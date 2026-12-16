import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, HeartPulse, Smartphone } from 'lucide-react';
import { heartSlides } from '../data/siteContent.js';
import './HeartIntroCarousel.css';

const SLIDE_MS = 4400;
const tiles = [
  { glyph: 'A', label: 'ACTIVE' },
  { glyph: '+', label: 'HEALTHY' },
  { glyph: 'Z', label: 'SLEEP' },
  { glyph: 'heart', label: 'CARE' }
];

/* Counts up from 0 to `to` when the slide appears */
function CountUp({ to, delay = 0.25, duration = 900 }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    let startTime;
    const t = window.setTimeout(() => {
      const tick = (now) => {
        if (!startTime) startTime = now;
        const p = Math.min((now - startTime) / duration, 1);
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay * 1000);
    return () => { window.clearTimeout(t); cancelAnimationFrame(raf); };
  }, [to, delay, duration]);
  return <>{val}</>;
}

function Chips() {
  return (
    <>
      <motion.div className="hm-chip hm-chip-bpm" initial={{ opacity: 0, y: -10, scale: .9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .25, duration: .5 }}>
        <Heart size={16} fill="currentColor" /> <b>72 BPM</b>
      </motion.div>
      <motion.div className="hm-chip hm-chip-spo2" initial={{ opacity: 0, y: 10, scale: .9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .35, duration: .5 }}>
        <span className="hm-o2">O<sub>2</sub></span> <b>98%</b>
      </motion.div>
    </>
  );
}

/* Smartwatch slide: tilted watch with live BPM / SpO2 + ECG line and floating cards */
function WatchVisual() {
  const [bpm, setBpm] = useState(72);
  const [spo2, setSpo2] = useState(98);
  useEffect(() => {
    const a = setInterval(() => setBpm((v) => Math.min(80, Math.max(68, v + Math.floor(Math.random() * 5) - 2))), 1500);
    const b = setInterval(() => setSpo2((v) => Math.min(99, Math.max(97, v + Math.floor(Math.random() * 3) - 1))), 3500);
    return () => { clearInterval(a); clearInterval(b); };
  }, []);
  const ecg = 'M0 22 L12 22 L16 18 L20 22 L34 22 L38 26 L44 4 L50 36 L55 22 L70 22 L76 17 L82 22 L100 22';
  return (
    <div className="hm-visual hm-visual-watch">
      <div className="hm-disc" />
      <span className="hm-ring hm-ring-a" /><span className="hm-ring hm-ring-b" />
      <motion.div className="hm-watch-wrap" initial={{ scale: .9, opacity: 0, rotate: 4 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }}>
        <div className="hm-watch">
          <div className="hm-w-strap top" />
          <div className="hm-w-crown" />
          <div className="hm-w-case">
            <div className="hm-w-screen">
              <div className="hm-w-top"><span>CVENGINE</span><em><i /> READY</em></div>
              <HeartPulse className="hm-w-icon" size={32} strokeWidth={2} />
              <div className="hm-w-bpm"><b>{bpm}</b><small>BPM</small></div>
              <div className="hm-w-line" />
              <div className="hm-w-spo2"><span>SpO<sub>2</sub></span><b>{spo2}%</b></div>
              <div className="hm-w-ecg"><svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path d={ecg} /><path d={ecg} transform="translate(100 0)" /></svg></div>
            </div>
          </div>
          <div className="hm-w-strap bottom" />
        </div>
      </motion.div>
      <motion.div className="hm-wcard hm-wcard-bpm" initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .3, duration: .5 }}>
        <span className="ic"><Heart size={16} fill="currentColor" /></span>
        <span className="tx"><b>{bpm} BPM</b><small>Heart rate</small></span>
        <Heart size={12} fill="currentColor" className="ok" />
      </motion.div>
      <motion.div className="hm-wcard hm-wcard-spo2" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .45, duration: .5 }}>
        <span className="ic o2">O<sub>2</sub></span>
        <span className="tx"><b>{spo2}%</b><small>Blood oxygen</small></span>
        <Check size={14} strokeWidth={3} className="ok" />
      </motion.div>
      <motion.div className="hm-wcard hm-wcard-app" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6, duration: .5 }}>
        <span className="ic app"><Smartphone size={14} /></span>
        <span className="tx"><b>HeartMonitor app</b><small>Your readings, clearly shown</small></span>
      </motion.div>
      <span className="hm-wbtn"><HeartPulse size={18} /></span>
    </div>
  );
}

function Visual({ type }) {
  const heartImg = <img className="hm-heart-img" src="/images/heart-clean.png" alt="" draggable="false" />;
  if (type === 'heart-small' || type === 'heart-big') {
    return (
      <div className={`hm-visual hm-visual-heart ${type === 'heart-big' ? 'is-big' : ''}`}>
        <div className="hm-disc" />
        <motion.div className="hm-heart-wrap" initial={{ scale: .88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }}>
          {heartImg}
        </motion.div>
        <Chips />
      </div>
    );
  }
  if (type === 'watch') return <WatchVisual />;
  if (type === 'vitals') {
    return (
      <div className="hm-visual hm-visual-vitals">
        <div className="hm-disc" />
        <motion.div className="hm-vital" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .1, duration: .5 }}>
          <span className="hm-vital-icon"><Heart size={26} fill="currentColor" /></span>
          <span className="hm-vital-copy"><strong><CountUp to={82} /><em>BPM</em></strong><small>Heart Rate</small></span>
        </motion.div>
        <motion.div className="hm-vital" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .25, duration: .5 }}>
          <span className="hm-vital-icon hm-o2-big">O<sub>2</sub></span>
          <span className="hm-vital-copy"><strong><CountUp to={98} delay={.4} /><em>%</em></strong><small>Blood Oxygen</small></span>
        </motion.div>
      </div>
    );
  }
  if (type === 'tiles') {
    return (
      <div className="hm-visual hm-visual-tiles">
        <div className="hm-disc" />
        <div className="hm-tiles">
          {tiles.map((t, i) => (
            <motion.div className="hm-tile" key={t.label} initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .08 * i + .1, duration: .45, ease: [0.22, 1, 0.36, 1] }}>
              {t.glyph === 'heart' ? <Heart size={40} fill="currentColor" /> : <span className="hm-glyph">{t.glyph}</span>}
              <small>{t.label}</small>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="hm-visual hm-visual-hands">
      <div className="hm-disc" />
      <motion.div className="hm-hands-wrap" initial={{ scale: .9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .6, ease: [0.22, 1, 0.36, 1] }}>
        <img className="hm-hands-img" src="/images/hands-heart.png" alt="Hands holding a heart with a heartbeat line" draggable="false" />
      </motion.div>
      <Chips />
    </div>
  );
}

export default function HeartIntroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDirection(1);
      setCurrent((v) => (v + 1) % heartSlides.length);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [current]);

  const selectSlide = (index) => {
    if (index === current) return;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  const slide = heartSlides[current];

  return (
    <div className="hm-carousel" aria-label="HeartMonitor introduction slides">
      <span className="hm-bg-circle hm-bg-a" />
      <span className="hm-bg-circle hm-bg-b" />
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={current}
          className="hm-slide"
          custom={direction}
          initial={{ opacity: 0, x: direction * 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -60 }}
          transition={{ duration: .5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Visual type={slide.visual} />
          <div className="hm-copy">
            <div className="hm-count"><i />{String(current + 1).padStart(2, '0')} / {String(heartSlides.length).padStart(2, '0')}</div>
            <span className="hm-kicker">{slide.kicker}</span>
            <h2>{slide.line1}<br /><span>{slide.line2}</span></h2>
            <p>{slide.detail}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="hm-dots" role="tablist" aria-label="Choose introduction slide">
        {heartSlides.map((item, index) => (
          <button key={item.kicker} type="button" role="tab" aria-label={`Show slide ${index + 1}`}
            aria-selected={current === index} className={current === index ? 'active' : ''}
            onClick={() => selectSlide(index)} />
        ))}
      </div>
    </div>
  );
}
