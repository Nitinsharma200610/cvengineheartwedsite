import {
  Activity, Bell, Bluetooth, CalendarDays, Check, ChevronRight,
  Droplets, Heart, History, Settings, Smartphone, Volume2, Watch, Wifi
} from 'lucide-react';
import WifiIcon from './WifiIcon.jsx';

const screenData = [
  {
    id: 'connect', number: '01', title: 'Connect your HeartMonitor',
    text: 'Find your wearable and follow the simple steps to get ready for a reading.'
  },
  {
    id: 'history', number: '02', title: 'Review saved readings',
    text: 'Return to earlier heart-rate and blood-oxygen records from your monitoring sessions.'
  },
  {
    id: 'settings', number: '03', title: 'Choose your alerts',
    text: 'Manage the notification, sound and vibration preferences available in your app.'
  }
];

function PhoneFrame({ type }) {
  return (
    <div className={`demo-phone demo-phone-${type}`}>
      <div className="demo-statusbar"><span>9:41</span><span><WifiIcon size={11}/><span className="demo-signal">▮▮▮</span> 88%</span></div>
      <div className="demo-brand"><span>CV</span>ENGINE</div>
      {type === 'connect' && <>
        <div className="demo-screen-heading"><small>DEVICE SETUP</small><h4>Find Your<br/><em>Heart Monitor.</em></h4><p>Keep your HeartMonitor powered on and close to your phone while connecting.</p></div>
        <div className="demo-connect-graphic"><div className="demo-connect-ring"><span><Bluetooth size={31}/></span><i/><i/><i/><i/></div></div>
        <div className="demo-device-found"><span className="demo-device-icon"><Watch size={17}/></span><span><b>HeartMonitor</b><small>Ready to connect</small></span><span className="demo-found-dot"/></div>
        <div className="demo-connect-button">Connect device <ChevronRight size={14}/></div>
      </>}
      {type === 'history' && <>
        <div className="demo-screen-heading compact"><small>HEALTH HISTORY</small><h4>Your Heart,<br/><em>Your Records.</em></h4><p>Review your saved heart-rate and blood-oxygen readings.</p></div>
        <div className="demo-summary-row">
          <div><span><Heart size={14} fill="currentColor"/></span><b>12</b><small>Saved readings</small></div>
          <div><span><Droplets size={14}/></span><b>98%</b><small>Latest SpO₂</small></div>
        </div>
        <div className="demo-history-panel"><div className="demo-panel-title"><b>Reading Timeline</b><small>Recent</small></div>
          <div className="demo-reading"><span className="demo-reading-icon"><Heart size={13}/></span><span><b>Heart rate</b><small>Today · 9:30 AM</small></span><strong>72 <small>BPM</small></strong></div>
          <div className="demo-reading"><span className="demo-reading-icon oxygen"><Droplets size={13}/></span><span><b>Blood oxygen</b><small>Today · 9:30 AM</small></span><strong>98<small>%</small></strong></div>
          <div className="demo-timeline"><i/><span>Previous session saved</span></div>
        </div>
      </>}
      {type === 'settings' && <>
        <div className="demo-screen-heading settings-heading"><small>YOUR PREFERENCES</small><h4>Settings</h4><p>Manage your app preferences</p></div>
        <div className="demo-settings-panel"><div className="demo-panel-title"><b>Notifications</b><small>Stay informed</small></div>
          {[[Bell,'Notifications','Receive monitoring alerts'],[Volume2,'Sound','Sound for important alerts'],[Activity,'Vibration','Vibration for important alerts']].map(([Icon,label,desc])=><div className="demo-setting-row" key={label}><span className="demo-setting-icon"><Icon size={15}/></span><span><b>{label}</b><small>{desc}</small></span><i className="demo-toggle"><i/></i></div>)}
        </div>
        <div className="demo-settings-foot"><Settings size={13}/> Preferences can be changed anytime</div>
      </>}
      <div className="demo-bottom-nav"><span><Heart size={14}/></span><span><Activity size={14}/></span><span><CalendarDays size={14}/></span><span><Settings size={14}/></span></div>
    </div>
  );
}

export default function AppScreenshots() {
  return (
    <section className="app-screens-section" aria-labelledby="app-screens-title">
      <div className="screens-heading">
        <div><div className="eyebrow"><span/> A LOOK INSIDE THE APP</div><h3 id="app-screens-title">Made to feel <span>simple and clear.</span></h3></div>
        <p>Explore how you can connect your device, review saved readings and manage the preferences available in HeartMonitor.</p>
      </div>
      <div className="app-screens-grid">
        {screenData.map((screen) => (
          <article className="app-screen-card" key={screen.id}>
            <div className={`app-screen-preview preview-${screen.id}`}><PhoneFrame type={screen.id}/></div>
            <div className="app-screen-copy"><span>{screen.number}</span><div><h4>{screen.title}</h4><p>{screen.text}</p></div></div>
          </article>
        ))}
      </div>
    </section>
  );
}
