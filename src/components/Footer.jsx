import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { ADDRESS, EMAIL, MAPS_URL, PHONE_DISPLAY } from '../data/jet';

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <a className="brand" href="#top">
            <span className="brand-jet">JET</span>
            <span className="brand-word">Location</span>
          </a>
          <p>Location de voitures à Marrakech et à l'aéroport Ménara. Prix affichés, réservation directe sur WhatsApp.</p>
        </div>
        <ul className="footer-links">
          <li><a href={MAPS_URL} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> {ADDRESS}</a></li>
          <li><a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}><Phone size={15} /> {PHONE_DISPLAY}</a></li>
          <li><a href={`mailto:${EMAIL}`}><Mail size={15} /> {EMAIL}</a></li>
        </ul>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} Jet Location · Marrakech</span>
        <span>Aperçu réalisé par Souhail</span>
      </div>
    </footer>
  );
}
