import React from 'react';
import { ArrowRight } from 'lucide-react';
import { optimized } from '../data/jet';

const BAND = optimized('/assets/jet-marrakech-section-editorial-v3.webp', [1080, 1920]);

const STEPS = [
  { n: '01', title: 'Choisissez dates et point Jet', copy: "Aéroport Ménara, agence ou livraison à votre riad. Les prix de toute la flotte se mettent à jour." },
  { n: '02', title: 'Comparez le total, pas le tarif', copy: 'Chaque voiture affiche le prix pour votre séjour, remise longue durée comprise.' },
  { n: '03', title: 'Envoyez, Jet confirme', copy: 'Votre demande complète part sur WhatsApp. Jet confirme la voiture et le rendez-vous.' },
];

export default function HowItWorks({ onBook }) {
  return (
    <section className="steps shell" id="how-it-works">
      <div className="section-head">
        <div>
          <p className="eyebrow">Comment ça marche</p>
          <h2>Trois étapes, deux minutes.</h2>
        </div>
      </div>

      <ol className="steps-list">
        {STEPS.map((s, i) => (
          <li key={s.n} data-reveal style={{ '--i': i }}>
            <span className="step-n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.copy}</p>
          </li>
        ))}
      </ol>

      <div className="cta-band" data-reveal>
        <img src={BAND.src} srcSet={BAND.srcSet} sizes="(max-width: 1240px) 100vw, 1240px" alt="" loading="lazy" decoding="async" />
        <div className="cta-band-scrim" aria-hidden="true" />
        <div className="cta-band-body">
          <p className="eyebrow">Prochaine étape</p>
          <h2>Votre voiture vous attend à Marrakech.</h2>
          <button type="button" className="btn btn-light" onClick={onBook}>
            Calculer mon prix <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
