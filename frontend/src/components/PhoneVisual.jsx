import { Activity, ArrowRight, CircleDot, Clock3, Droplets, Heart, Menu } from 'lucide-react';

export default function PhoneVisual() {
  return (
    <div className="phone-wrap">
      <div className="phone">
        <div className="phone-notch" />
        <div className="phone-head"><span>9:41</span><span>••• ▰</span></div>
        <div className="phone-brand">CV<span>ENGINE</span></div>
        <p className="phone-welcome">Hello, User</p>
        <small className="phone-sub">Your heart health at a glance.</small>
        <div className="phone-status"><span className="status-dot" /> DEVICE CONNECTED</div>
        <div className="phone-metrics">
          <div><Heart size={15} fill="#e53935" color="#e53935" /><small>HEART RATE</small><b>72 <em>BPM</em></b></div>
          <div><Droplets size={15} color="#e53935" /><small>BLOOD OXYGEN</small><b>98 <em>%</em></b></div>
        </div>
        <div className="phone-chart"><div className="chart-title">Heart rate overview <span>Today</span></div>
          <svg viewBox="0 0 250 75" aria-hidden="true"><path className="chart-fill" d="M0 58 C20 52 25 55 42 39 S68 51 82 36 S110 42 126 27 S151 38 170 20 S202 30 220 14 S240 20 250 8 L250 75 L0 75Z" /><path className="chart-line" d="M0 58 C20 52 25 55 42 39 S68 51 82 36 S110 42 126 27 S151 38 170 20 S202 30 220 14 S240 20 250 8" /></svg>
        </div>
        <div className="phone-history"><span className="history-icon"><Clock3 size={16} /></span><div><b>Reading history</b><small>Your saved readings</small></div><ArrowRight size={15} /></div>
        <div className="phone-nav"><span>⌂</span><Heart size={18} fill="#e53935" color="#e53935" /><CircleDot size={16} /><Menu size={17} /></div>
      </div>
    </div>
  );
}
