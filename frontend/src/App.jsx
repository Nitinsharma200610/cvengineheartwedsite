import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Header from './components/Header.jsx';
import Logo from './components/Logo.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import JoinProjectModal from './components/JoinProjectModal.jsx';

export default function App() {
  const [active, setActive] = useState('home');
  const [joinOpen, setJoinOpen] = useState(false);
  const closeJoin = useCallback(() => setJoinOpen(false), []);

  useEffect(() => {
    const sections = ['home', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-20% 0px -58% 0px', threshold: [0, 0.1, 0.25, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return <>
    <Header active={active} setActive={setActive} onJoin={() => setJoinOpen(true)} />
    {joinOpen && <JoinProjectModal onClose={closeJoin} />}
    <main>
      <HomePage />
      <AboutPage />
      <ContactPage />
    </main>
    <footer className="footer">
      <div className="container footer-main">
        <Logo />
        <p>Smarter Health Monitoring.<br />A More Connected Future.</p>
        <a href="#home" className="back-top">Back to top <ArrowUpRight size={15} /></a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} CV ENGINE. All rights reserved.</span>
        <span>HEARTMONITOR · SMART HEART CARE</span>
      </div>
    </footer>
  </>;
}
