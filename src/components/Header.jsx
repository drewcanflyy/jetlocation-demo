import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/jet';

const NAV = [
  { label: 'Voitures', id: 'fleet' },
  { label: 'Avantages', id: 'experience' },
  { label: 'Points Jet', id: 'points' },
  { label: 'Questions', id: 'faq' },
];

export default function Header({ onBook }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <a className="brand" href="#top" aria-label="Jet Location, accueil">
          <span className="brand-jet">JET</span>
          <span className="brand-word">Location</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} aria-current={active === n.id ? 'true' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a className="nav-phone" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <button type="button" className="btn btn-dark btn-sm" onClick={onBook}>Réserver</button>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav className="mobile-nav" aria-label="Navigation mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <button type="button" className="btn btn-accent" onClick={() => { setOpen(false); onBook(); }}>
            Calculer mon prix
          </button>
        </nav>
      )}
    </header>
  );
}
