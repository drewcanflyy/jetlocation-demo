import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/jet';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="faq-section page-shell" style={{ maxWidth: '820px' }}>
      <div className="faq-heading" style={{ textAlign: 'center', margin: '0 auto' }}>
        <h2>Questions fréquentes.</h2>
        <p style={{ margin: '10px auto 0' }}>
          Tout ce qu'il faut savoir avant de louer avec Jet à Marrakech.
        </p>
      </div>

      <div className="faq-list">
        {FAQS.map((faq, i) => {
          const isOpen = openIdx === i;
          return (
            <div key={i} className="faq-item">
              <button
                type="button"
                className="faq-button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : i)}
              >
                {faq.q}
                <ChevronDown
                  size={18}
                  style={{
                    flexShrink: 0,
                    marginLeft: '12px',
                    transform: isOpen ? 'rotate(180deg)' : 'none',
                    transition: 'transform 220ms ease',
                  }}
                />
              </button>
              {isOpen && <div className="faq-answer">{faq.a}</div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
