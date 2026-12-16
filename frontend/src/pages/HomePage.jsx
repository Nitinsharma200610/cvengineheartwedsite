import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, HeartPulse, ShieldCheck } from 'lucide-react';
import HeartIntroCarousel from '../components/HeartIntroCarousel.jsx';
import ConnectionFlow from '../components/ConnectionFlow.jsx';
import { journey } from '../data/siteContent.js';
import { fadeUp } from '../lib/animations.js';

export default function HomePage() {
  return <>
<section id="home" className="hero section-anchor">
        <div className="hero-bg-shape"/>
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial="hidden" animate="show" variants={fadeUp}>
            <div className="eyebrow"><span/> SMART HEART CARE</div>
            <h1>Your Heart Health,<br/><span>In Your Hands.</span></h1>
            <p className="hero-lead">CVengine HeartMonitor helps you keep an eye on important health readings with a wearable companion and a simple mobile app. Check your heart rate, view blood oxygen readings and revisit your monitoring history.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#about">Explore HeartMonitor <ArrowRight size={18}/></a><a className="btn btn-ghost" href="#about">See how it helps <ArrowDown size={17}/></a></div>
            <div className="hero-proof"><div className="proof-icon"><HeartPulse size={18}/></div><div><b>Everyday awareness</b><small>Understand your readings over time</small></div><span className="proof-divider"/><div className="proof-icon blue"><ShieldCheck size={18}/></div><div><b>Made for your routine</b><small>Simple, connected monitoring</small></div></div>
          </motion.div>
          <motion.div className="hero-art" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}><HeartIntroCarousel/></motion.div>
        </div>
        <div className="container hero-bottom"><span>SMARTER HEALTH MONITORING. A MORE CONNECTED FUTURE.</span><div className="bottom-line"/></div>
      </section>
<section id="how-it-helps" className="section roadmap-section section-anchor">
        <div className="container">
          <div className="center-heading"><div className="eyebrow"><span/> YOUR HEARTMONITOR JOURNEY</div><h2>From getting connected<br/><span>to reviewing your readings.</span></h2><p>Here is how HeartMonitor fits into your personal health awareness routine.</p></div>
          <ConnectionFlow/>
          <div className="roadmap-grid">{journey.map((item,i)=>{const Icon=item.icon;return <motion.article className="roadmap-card" key={item.n} initial="hidden" whileInView="show" viewport={{once:true,amount:.2}} variants={fadeUp} transition={{delay:i*.05}}><div className="roadmap-top"><span>{item.n}</span><small>{item.tag}</small></div><div className="roadmap-icon"><Icon size={22}/></div><h3>{item.title}</h3><p>{item.desc}</p></motion.article>})}</div>
          <div className="tech-note"><div className="tech-note-icon"><HeartPulse size={21}/></div><div><b>A helpful companion for everyday awareness</b><p>Use your readings as information to discuss with a qualified healthcare professional when needed. HeartMonitor does not provide a medical diagnosis.</p></div></div>
        </div>
      </section>
<section className="intro-strip"><div className="container strip-grid"><div><span className="strip-kicker">A SIMPLE WAY TO STAY AWARE</span><h2>Know your readings. <span>Feel more informed.</span></h2></div><p>HeartMonitor brings your wearable and mobile experience together, helping you check key readings, understand your monitoring status and revisit the records you have saved.</p></div></section>
  </>;
}
