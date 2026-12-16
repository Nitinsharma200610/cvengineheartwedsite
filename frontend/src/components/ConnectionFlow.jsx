import { useEffect, useRef, useState } from 'react';
import { Activity, Bluetooth, CalendarDays, Check, Droplet, Gauge, Heart, History, Settings, Watch } from 'lucide-react';
import WifiIcon from './WifiIcon.jsx';
import './ConnectionFlow.css';

/* ---------- helpers ---------- */
const pad = (n) => String(n).padStart(2, '0');
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const t12 = (d) => `${d.getHours() % 12 || 12}:${pad(d.getMinutes())}`;
const t12ampm = (d) => `${t12(d)} ${d.getHours() < 12 ? 'AM' : 'PM'}`;

function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id); }, []);
  return now;
}

/* scales the fixed 1000x560 stage to whatever width is available */
function useFit(W) {
  const ref = useRef(null);
  const [s, setS] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(Math.min(1.15, e.contentRect.width / W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [W]);
  return [ref, s];
}

/* true on phones -> the diagram is drawn top-to-bottom instead of left-to-right */
function useMedia(q) {
  const [m, setM] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const mq = window.matchMedia(q);
    const h = (e) => setM(e.matches);
    setM(mq.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, [q]);
  return m;
}

const steps = [
  { name: 'Wear', sub: 'Device', Icon: Watch },
  { name: 'Connect', sub: 'Get ready', Icon: Bluetooth },
  { name: 'Monitor', sub: 'Take a reading', Icon: Gauge },
  { name: 'Understand', sub: 'View readings', Icon: Activity },
  { name: 'Review', sub: 'Saved history', Icon: History }
];

/* the 4 connection paths (design coordinates, 1000 x 560) */
const PH = {
  btIn:  'M338 285 C 395 285 400 190 450 190',
  wfIn:  'M338 285 C 395 285 400 380 450 380',
  btOut: 'M550 190 C 612 190 640 255 698 258',
  wfOut: 'M550 380 C 612 380 640 315 698 312'
};
/* vertical version (phones): 360 x 1200 */
const PV = {
  btIn:  'M180 296 C 180 345 90 335 90 380',
  wfIn:  'M180 296 C 180 345 270 335 270 380',
  btOut: 'M90 568 C 90 610 180 600 180 645',
  wfOut: 'M270 568 C 270 610 180 600 180 645'
};

function Flow({ d, on, dur = 2.2, begin = 0 }) {
  return (
    <>
      <path d={d} className={`cf-line ${on ? 'on' : ''}`} markerEnd={`url(#cfArrow${on ? 'On' : 'Off'})`} />
      {on && (
        <circle r="5.5" className="cf-dot">
          <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={d} />
        </circle>
      )}
    </>
  );
}

/* seconds ring around a watch screen */
function Ring({ sec }) {
  return (
    <svg className="cf-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <rect x="2" y="2" width="96" height="96" rx="24" pathLength="100" strokeDasharray={`${(sec / 60) * 100} 100`} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function ConnectionFlow() {
  const now = useNow();
  const vertical = useMedia('(max-width: 760px)');
  const W = vertical ? 360 : 1000;
  const H = vertical ? 1200 : 560;
  const P = vertical ? PV : PH;
  const [fitRef, scale] = useFit(W);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [link, setLink] = useState('bluetooth'); // 'bluetooth' | 'wifi'
  const [vit, setVit] = useState({ bpm: 72, spo2: 98, saved: 12, stamp: null });

  const connected = step >= 1;
  const monitoring = step >= 2;

  /* walk through the steps once, then stay on "Review" */
  useEffect(() => {
    if (!auto || step >= 4) return;
    const t = setTimeout(() => setStep((s) => s + 1), 2600);
    return () => clearTimeout(t);
  }, [step, auto]);

  /* live readings only while monitoring */
  useEffect(() => {
    if (!monitoring) return;
    const a = setInterval(() => setVit((v) => ({ ...v, bpm: clamp(v.bpm + rnd(-2, 2), 66, 82) })), 1500);
    const b = setInterval(() => setVit((v) => ({ ...v, spo2: clamp(v.spo2 + rnd(-1, 1), 96, 99) })), 3500);
    const c = setInterval(() => setVit((v) => ({ ...v, saved: v.saved + 1, stamp: new Date() })), 7000);
    return () => { clearInterval(a); clearInterval(b); clearInterval(c); };
  }, [monitoring]);

  const pick = (i) => { setAuto(false); setStep(i); };
  const bt = connected && link === 'bluetooth';
  const wf = connected && link === 'wifi';
  const sec = now.getSeconds();
  const LinkIcon = link === 'bluetooth' ? Bluetooth : WifiIcon;
  const stamp = t12ampm(vit.stamp || now);

  return (
    <div className="cf">
      {/* ---------- steps ---------- */}
      <ol className="cf-steps">
        {steps.map(({ name, sub, Icon }, i) => (
          <li key={name} className="cf-step-wrap">
            <button type="button" className={`cf-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`} onClick={() => pick(i)} aria-current={i === step ? 'step' : undefined}>
              <span className="cf-step-icon"><Icon size={20} /></span>
              <span className="cf-step-text"><b>{name}</b><small>{sub}</small></span>
              {i < step && <span className="cf-check"><Check size={12} strokeWidth={3} /></span>}
            </button>
            {i < 4 && <span className="cf-step-arrow" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>

      {/* ---------- stage ---------- */}
      <div className="cf-fit" ref={fitRef} style={{ height: H * scale }}>
        <div className={`cf-stage ${vertical ? 'v' : ''}`} style={{ width: W, height: H, transform: `scale(${scale})` }}>
          {/* connection lines */}
          <svg className="cf-lines" style={{ width: W, height: H }} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
            <defs>
              {[['On', '#e5202f'], ['Off', '#f2b7bc']].map(([k, c]) => (
                <marker key={k} id={`cfArrow${k}`} markerWidth="14" markerHeight="14" refX="9" refY="7" orient="auto" markerUnits="userSpaceOnUse">
                  <path d="M3 2.5 L10 7 L3 11.5" fill="none" stroke={c} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </marker>
              ))}
            </defs>
            <Flow d={P.btIn} on={bt} />
            <Flow d={P.btOut} on={bt} begin={1.1} />
            <Flow d={P.wfIn} on={wf} />
            <Flow d={P.wfOut} on={wf} begin={1.1} />
          </svg>

          {/* watches */}
          <div className="cf-disc" />
          <div className="cf-watch cf-sq">
            <div className="cf-strap top"><i /></div>
            <div className="cf-case"><div className="cf-screen">
              <Ring sec={sec} />
              <div className="cf-sq-top"><small>HEART RATE</small>{connected && <LinkIcon size={11} />}</div>
              <div className="cf-sq-bpm"><b>{vit.bpm}</b><small>BPM</small></div>
              <div className="cf-pill"><span className="o2">O<sub>2</sub></span> SpO₂ <b>{vit.spo2}%</b></div>
            </div></div>
            <div className="cf-strap bottom"><i /><i /><i /></div>
          </div>
          <div className="cf-watch cf-band">
            <div className="cf-strap top"><i /></div>
            <div className="cf-case"><div className="cf-screen">
              <Ring sec={sec} />
              <div className="cf-band-top">{connected && <LinkIcon size={9} />}<small>HEART</small></div>
              <div className="cf-band-time"><b>{vit.bpm}</b><em>BPM</em><b className="r">{vit.spo2}<i>%</i></b><em>SpO₂</em></div>
            </div></div>
            <div className="cf-strap bottom"><i /><i /><i /></div>
          </div>

          {/* bluetooth / wifi */}
          <div className="cf-label cf-label-bt"><b>Bluetooth</b><span>Keep the device close to the phone</span></div>
          <button type="button" className={`cf-node cf-node-bt ${bt ? 'on' : ''}`} onClick={() => { setLink('bluetooth'); if (!connected) pick(1); }} aria-pressed={bt} aria-label="Use Bluetooth"><Bluetooth size={46} strokeWidth={2.4} /></button>
          <button type="button" className="cf-or" onClick={() => setLink((l) => (l === 'bluetooth' ? 'wifi' : 'bluetooth'))} aria-label="Switch between Bluetooth and Wi-Fi">OR</button>
          <button type="button" className={`cf-node cf-node-wf ${wf ? 'on' : ''}`} onClick={() => { setLink('wifi'); if (!connected) pick(1); }} aria-pressed={wf} aria-label="Use Wi-Fi"><WifiIcon size={50} strokeWidth={2.4} /></button>
          <div className="cf-label cf-label-wf"><b>Wi‑Fi</b><span>Stay on the same network</span></div>

          {/* phone */}
          <div className="cf-phone"><div className="cf-pscreen">
            <div className="cf-status">
              <span>{t12(now)}</span>
              <span className="cf-status-r">
                <Bluetooth size={11} className={bt ? 'lit' : ''} />
                <WifiIcon size={12} className={wf ? 'lit' : ''} />
                <span className="cf-bars"><i /><i /><i /><i className="dim" /></span>
                <em>88%</em>
              </span>
            </div>
            <div className="cf-logo"><span>CV</span>ENGINE</div>
            <small className="cf-kicker">HEALTH HISTORY</small>
            <h4>Your Heart,<br /><span>Your Records.</span></h4>
            <p>Review your saved heart-rate and blood-oxygen readings.</p>
            <div className="cf-stats">
              <div><span className="ic"><Heart size={15} fill="currentColor" /></span><b>{vit.saved}</b><small>Saved readings</small></div>
              <div><span className="ic"><Droplet size={15} /></span><b>{vit.spo2}%</b><small>Latest SpO₂</small></div>
            </div>
            <div className="cf-timeline">
              <div className="cf-tl-head"><b>Reading Timeline</b><em>Recent</em></div>
              <div className="cf-row"><span className="ic"><Heart size={14} /></span><span className="tx"><b>Heart rate</b><small>today · {stamp}</small></span><strong className={monitoring ? 'live' : ''}>{vit.bpm}<small>BPM</small></strong></div>
              <div className="cf-row"><span className="ic"><Droplet size={14} /></span><span className="tx"><b>Blood oxygen</b><small>today · {stamp}</small></span><strong>{vit.spo2}<small>%</small></strong></div>
            </div>
            <div className="cf-nav"><Heart size={18} className="act" /><Activity size={18} /><CalendarDays size={18} /><Settings size={18} /></div>
          </div></div>
          <div className="cf-appname">HeartMonitor app</div>
        </div>
      </div>
    </div>
  );
}
