import React, { useState } from 'react';
import { Clock3, MessageCircle, Phone, Plus } from 'lucide-react';
import { FAQS, HOURS, PHONE_DISPLAY, WHATSAPP_NUMBER } from '../data/jet';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="faq shell">
      <div className="faq-side">
        <p className="eyebrow">Questions</p>
        <h2>Avant de prendre la route.</h2>
        <div className="contact-card">
          <p>Une question qui n'est pas ici ? L'équipe répond sur WhatsApp.</p>
          <a className="btn btn-wa" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour Jet Location, j\'ai une question.')}`} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} /> Écrire à Jet
          </a>
          <a className="contact-line" href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}><Phone size={15} /> {PHONE_DISPLAY}</a>
          {HOURS.map((h) => <span key={h.days} className="contact-line"><Clock3 size={15} /> {h.days} · {h.time}</span>)}
        </div>
      </div>

      <div className="faq-list">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className={isOpen ? 'faq-item is-open' : 'faq-item'}>
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                  <span>{f.q}</span>
                  <Plus size={18} className="faq-icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-answer" id={`faq-${i}`} role="region">
                <div><p>{f.a}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
