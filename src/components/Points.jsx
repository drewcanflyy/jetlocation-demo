import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { LOCATIONS } from '../data/jet';

export default function Points({ onPick }) {
  const groups = [...new Set(LOCATIONS.map((l) => l.group))];
  return (
    <section id="points" className="points shell">
      <div className="section-head">
        <div>
          <p className="eyebrow">Points Jet</p>
          <h2>Récupérez la voiture où ça vous arrange.</h2>
        </div>
        <p className="lede">Touchez un point pour l'utiliser dans votre réservation. Le supplément s'ajoute au total.</p>
      </div>

      <div className="points-grid">
        {groups.map((g, gi) => (
          <div key={g} className="points-col" data-reveal style={{ '--i': gi }}>
            <h3>{g}</h3>
            <ul>
              {LOCATIONS.filter((l) => l.group === g).map((l) => (
                <li key={l.id}>
                  <button type="button" className="point" onClick={() => onPick(l.id)}>
                    <MapPin size={16} aria-hidden="true" />
                    <span className="point-name">{l.label}</span>
                    <span className={l.fee ? 'point-fee' : 'point-fee free'}>{l.fee ? `+${l.fee} DH` : 'Offert'}</span>
                    <ArrowUpRight size={15} className="go" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
