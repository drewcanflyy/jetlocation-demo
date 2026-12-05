import React from 'react';
import { Check, MessageCircle, Plane, Tag } from 'lucide-react';

export default function WhyUs() {
  return (
    <section className="why shell" id="experience">
      <div className="section-head">
        <div>
          <p className="eyebrow">Pourquoi Jet</p>
          <h2>Une agence de Marrakech qui répond, avec des prix clairs.</h2>
        </div>
        <p className="lede">« Jet dima m3ak » : une vraie personne sur WhatsApp, pas un comparateur à commission.</p>
      </div>

      <div className="bento">
        <article className="tile tile-price" data-reveal>
          <div className="tile-top">
            <span className="tile-icon"><Tag size={20} /></span>
            <h3>Le prix avant la question</h3>
            <p>Tarif par jour, remise longue durée et options : le client arrive sur WhatsApp avec un total, il ne demande plus « c'est combien ? ».</p>
          </div>
          <div className="receipt" aria-hidden="true">
            <div className="receipt-row"><span>Dacia Duster × 7 j</span><span>2 800</span></div>
            <div className="receipt-row good"><span>Remise -10 %</span><span>-280</span></div>
            <div className="receipt-row"><span>Siège bébé</span><span>210</span></div>
            <div className="receipt-row total"><span>Total</span><span>2 730 DH</span></div>
          </div>
        </article>

        <article className="tile tile-ink" data-reveal style={{ '--i': 1 }}>
          <span className="tile-icon"><Plane size={20} /></span>
          <h3>Aéroport Ménara</h3>
          <p>Le numéro de vol part avec la demande. Jet sait à quelle heure vous attendre.</p>
        </article>

        <article className="tile tile-accent" data-reveal style={{ '--i': 2 }}>
          <span className="tile-icon"><MessageCircle size={20} /></span>
          <h3>Une demande, un message</h3>
          <p>Modèle, dates, heure, lieu, options et total arrivent ensemble. Moins d'allers-retours.</p>
        </article>

        <article className="tile tile-wide" data-reveal style={{ '--i': 1 }}>
          <ul className="ticks">
            <li><Check size={16} /> Agence au 20 Bd Allal Al Fassi</li>
            <li><Check size={16} /> Points Jet à Agadir, Casablanca, Essaouira, Ouarzazate</li>
            <li><Check size={16} /> Conducteur additionnel offert</li>
            <li><Check size={16} /> Ouvert le dimanche, 12h–18h</li>
          </ul>
        </article>
      </div>
    </section>
  );
}
