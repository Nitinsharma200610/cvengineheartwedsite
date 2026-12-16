import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity, ArrowRight, Bell, Bluetooth, CalendarDays, Check, Droplets,
  Fingerprint, Gauge, HeartPulse, History, ShieldCheck, UserRound, Watch
} from 'lucide-react';
import PhoneVisual from '../components/PhoneVisual.jsx';
import AppScreenshots from '../components/AppScreenshots.jsx';
import { journey, features } from '../data/siteContent.js';
import { fadeUp } from '../lib/animations.js';

export default function AboutPage() {
  return <>
<section id="about" className="section about-section section-anchor">
        <div className="container">
          <div className="section-heading"><div><div className="eyebrow"><span/> ABOUT CVENGINE HEARTMONITOR</div><h2>Personal monitoring,<br/><span>made easier to follow.</span></h2></div><p>A connected health companion designed to make selected readings more accessible in your everyday routine.</p></div>
          <div className="about-grid">
            <div className="about-visual"><PhoneVisual/><div className="about-visual-note"><span className="note-pulse"/><div><b>Your health overview</b><small>Readings and saved history in one app</small></div></div></div>
            <div className="about-content"><p className="body-large">CVengine HeartMonitor is a wearable and mobile app experience that helps you view your heart rate and blood oxygen readings in a clear, convenient way.</p><p>When your wearable is connected and positioned correctly, the app can show the readings it receives. You can check your monitoring status, choose available alert preferences and return to saved readings whenever you want to review them.</p>
              <div className="ecosystem-list">
                {[
                  ['01','Connect your wearable','Get your device ready in the app'],
                  ['02','Check your readings','View heart rate and blood oxygen'],
                  ['03','Stay informed','See connection and monitoring status'],
                  ['04','Review your history','Return to readings saved on your phone']
                ].map(([n,t,d])=><div className="eco-row" key={n}><span>{n}</span><div><b>{t}</b><small>{d}</small></div><Check size={17}/></div>)}
              </div>
              <a className="text-link" href="#home">Explore your HeartMonitor journey <ArrowRight size={17}/></a>
            </div>
          </div>
          <AppScreenshots />
        </div>
      </section>

      

      <section className="section features-section">
        <div className="container"><div className="section-heading"><div><div className="eyebrow"><span/> MADE FOR EVERYDAY USE</div><h2>Helpful features,<br/><span>all in one place.</span></h2></div><p>Explore the key parts of the HeartMonitor app and how each one supports your monitoring experience.</p></div>
          <div className="feature-grid">{features.map((f,i)=>{const Icon=f.icon;return <motion.div className="feature-card" key={f.title} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp} transition={{delay:i*.05}}><div className="feature-icon"><Icon size={23}/></div><h3>{f.title}</h3><p>{f.desc}</p><span className="feature-number">0{i+1}</span></motion.div>})}</div>
        </div>
      </section>

      <section className="section data-section"><div className="container data-grid">
        <div><div className="eyebrow"><span/> YOUR HEALTH HISTORY</div><h2>Look back.<br/><span>Stay informed.</span></h2><p className="body-large">Your saved monitoring readings help you revisit the information collected during previous sessions, all from the History area of your app.</p>
          <ul className="data-points"><li><Check size={17}/> See previously saved heart rate and SpO₂ readings.</li><li><Check size={17}/> Review records from earlier monitoring sessions.</li><li><Check size={17}/> Use the available time filters to browse your history.</li><li><Check size={17}/> Your saved history stays on the phone where it was recorded.</li></ul>
        </div>
        <div className="data-card"><div className="data-card-head"><span className="db-icon"><History size={22}/></span><div><b>Your monitoring history</b><small>A simple view of saved readings</small></div><span className="local-badge"><span/> ON YOUR PHONE</span></div>
          <div className="db-table"><div className="db-row db-header"><span>READING</span><span>EXAMPLE</span><span>STATUS</span></div><div className="db-row"><span>Heart rate</span><b>72 BPM</b><em>Saved</em></div><div className="db-row"><span>Blood oxygen</span><b>98%</b><em>Saved</em></div><div className="db-row"><span>Session</span><b>Past reading</b><em>History</em></div></div>
          <div className="data-card-foot"><ShieldCheck size={17}/><span>Saved readings are available in the app on the same phone. Automatic online health-history syncing is not represented here.</span></div>
        </div>
      </div></section>

      <section className="section auth-section"><div className="container auth-grid">
        <div><div className="eyebrow"><span/> YOUR ACCOUNT</div><h2>Your profile.<br/><span>Your preferences.</span></h2><p className="body-large">Create or access your account, keep your personal profile up to date and manage the sign-in options available to you.</p><div className="auth-flow"><div><span>01</span><b>Enter your phone</b><small>Use your mobile number</small></div><ArrowRight/><div><span>02</span><b>Verify access</b><small>Confirm with a one-time code</small></div><ArrowRight/><div><span>03</span><b>Use your account</b><small>Manage your profile</small></div></div></div>
        <div className="auth-panel"><div className="auth-panel-icon"><UserRound size={28}/></div><h3>Manage your personal space</h3><p>Your profile area brings together the account and preferences you can manage in the app.</p><div className="auth-item"><Check size={16}/><span>View and update personal information</span></div><div className="auth-item"><Check size={16}/><span>Review age, gender and selected health details</span></div><div className="auth-item"><Check size={16}/><span>See connected sign-in methods where available</span></div><div className="auth-item"><Check size={16}/><span>Manage notification, sound and vibration preferences</span></div><div className="security-note"><ShieldCheck size={16}/> Your private sign-in codes and account credentials should never be shared.</div></div>
      </div></section>

      <section className="disclaimer"><div className="container disclaimer-inner"><div className="disclaimer-icon"><HeartPulse size={22}/></div><div><b>Important health information</b><p>CVengine HeartMonitor is intended to support personal health awareness. It is not a medical diagnostic or treatment device, and its readings should not replace professional medical advice or clinical assessment. If you have concerns about your health, speak with a qualified healthcare professional.</p></div></div></section>

      
  </>;
}
