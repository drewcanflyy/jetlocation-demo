import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { LOCATIONS } from '../data/jet';

export default function Points({ onPick }) {
  const groups = [...new Set(LOCATIONS.map((l) => l.group))];
  return (
    <section id="points" className="points-section page-shell">
      <div className="section-intro">
        <h2>Points Jet.</h2>
        <p>Choisissez où récupérer et rendre la voiture. Le supplément éventuel s'ajoute automatiquement au total.</p>
      </div>
      <div className="points-grid">
        {groups.map((g) => (
          <div key={g} className="points-col">
            <h3>{g}</h3>
            {LOCATIONS.filter((l) => l.group === g).map((l) => (
              <button key={l.id} type="button" className="point" onClick={() => onPick(l.id)}>
                <MapPin size={16} />
                <span>{l.label}</span>
                <em>{l.fee ? `+${l.fee} DH` : 'Offert'}</em>
                <ArrowRight size={15} className="go" />
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
