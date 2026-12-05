import React from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ADDRESS, EMAIL, HOURS, MAPS_URL, PHONE_DISPLAY, WHATSAPP_NUMBER } from '../data/jet';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="page-shell">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#top">
              <span className="brand-jet">JET</span>
              <span>Location</span>
            </a>
            <p className="footer-blurb">
              Location de voitures à Marrakech et à l'aéroport Ménara. Prix affichés, réservation directe sur WhatsApp, sans commission.
            </p>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <div className="footer-links-col">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer"><MapPin size={15} /> {ADDRESS}</a>
              <a href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}><Phone size={15} /> {PHONE_DISPLAY}</a>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={15} /> WhatsApp direct</a>
              <a href={`mailto:${EMAIL}`}><Mail size={15} /> {EMAIL}</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Horaires</h4>
            <div className="footer-links-col">
              {HOURS.map((h) => (
                <span key={h.days} className="hours-line"><Clock size={15} /> {h.days} · {h.time}</span>
              ))}
              <a href="#fleet">Nos 20 modèles</a>
              <a href="#points">Points Jet</a>
            </div>
          </div>
        </div>

        <div className="copyright">
          <span>© {new Date().getFullYear()} Jet Location · Marrakech, Maroc</span>
          <span>Aperçu réalisé par Souhail</span>
        </div>
      </div>
    </footer>
  );
}
