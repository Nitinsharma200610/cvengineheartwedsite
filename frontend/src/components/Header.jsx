import { useState } from 'react';
import { ArrowUpRight, Menu, UserPlus, X } from 'lucide-react';
import Logo from './Logo.jsx';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' }
];

export default function Header({ active, setActive, onJoin }) {
  const [open, setOpen] = useState(false);
  const navigate = (id) => {
    setActive(id);
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="header">
      <div className="nav-inner">
        <Logo />
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map(({ id, label }) => (
            <button key={id} type="button" aria-current={active === id ? 'page' : undefined}
              className={active === id ? 'nav-link active' : 'nav-link'} onClick={() => navigate(id)}>
              {label}
            </button>
          ))}
          <button type="button" className="nav-join" onClick={() => { setOpen(false); onJoin(); }}>
            <UserPlus size={16} /> Become a part of our project
          </button>
        </nav>
        <a className="nav-cta" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation"
          aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
