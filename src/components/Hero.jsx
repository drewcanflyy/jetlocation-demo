import React, { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, ChevronDown, Clock3, MapPin, Percent, Plane, Tag } from 'lucide-react';
import { HERO_IMAGE, LOCATIONS } from '../data/jet';
import { addDays, daysBetween, frDate, iso } from '../lib';

const today = new Date();

export default function Hero({ trip, onSearch }) {
  const [form, setForm] = useState(trip);
  const [error, setError] = useState('');
  useEffect(() => { setForm(trip); }, [trip]);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((p) => {
      const next = { ...p, [name]: value };
      if (name === 'pickup' && next.returnDate <= value) next.returnDate = iso(addDays(new Date(`${value}T12:00`), 1));
      return next;
    });
    setError('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.pickup || !form.returnDate || form.returnDate <= form.pickup) {
      setError('La date de retour doit être après la date de départ.');
      return;
    }
    onSearch(form);
  };

  const days = form.returnDate > form.pickup ? daysBetween(form.pickup, form.returnDate) : null;
  const groups = [...new Set(LOCATIONS.map((l) => l.group))];

  return (
    <main id="top">
      <section className="hero">
        <img className="hero-image" src={HERO_IMAGE} alt="Voiture de location devant la Koutoubia à Marrakech, au crépuscule" fetchPriority="high" />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-content shell">
          <p className="eyebrow hero-eyebrow" data-reveal>
            <span className="live-dot" /> Agence ouverte 7j/7 · Marrakech
          </p>
          <h1 data-reveal style={{ '--i': 1 }}>
            Le prix de votre voiture, <em>avant</em> de demander.
          </h1>
          <p className="hero-copy" data-reveal style={{ '--i': 2 }}>
            20 modèles, de la Picanto au Jogger 7 places. Vous voyez le total tout de suite et vous réservez sur WhatsApp, sans plateforme ni commission.
          </p>
        </div>
      </section>

      <section className="booking-wrap shell" id="book" aria-label="Choisir vos dates">
        <form className="booking-form" onSubmit={submit} noValidate data-reveal style={{ '--i': 3 }}>
          <div className="field field-location">
            <label htmlFor="locationId">Prise en charge</label>
            <div className="input-shell">
              <MapPin size={18} aria-hidden="true" />
              <select id="locationId" name="locationId" value={form.locationId} onChange={update}>
                {groups.map((g) => (
                  <optgroup key={g} label={g}>
                    {LOCATIONS.filter((l) => l.group === g).map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                  </optgroup>
                ))}
              </select>
              <ChevronDown size={15} aria-hidden="true" className="chev" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="pickup">Départ</label>
            <div className="input-shell">
              <CalendarDays size={18} aria-hidden="true" />
              <input id="pickup" name="pickup" type="date" min={iso(today)} value={form.pickup} onChange={update} />
            </div>
            <span className="field-hint">{form.pickup && frDate(form.pickup)}</span>
          </div>

          <div className="field">
            <label htmlFor="returnDate">Retour</label>
            <div className="input-shell">
              <CalendarDays size={18} aria-hidden="true" />
              <input id="returnDate" name="returnDate" type="date" min={form.pickup} value={form.returnDate} onChange={update} aria-invalid={!!error} aria-describedby={error ? 'date-error' : undefined} />
            </div>
            <span className="field-hint">{form.returnDate && frDate(form.returnDate)}</span>
          </div>

          <button className="btn btn-accent search-button" type="submit">
            <span>{days ? `Voir les prix · ${days} j` : 'Voir les prix'}</span>
            <ArrowRight size={17} />
          </button>

          {error && <p className="form-error" id="date-error" role="alert">{error}</p>}
        </form>

        <ul className="trust-strip" data-reveal style={{ '--i': 4 }}>
          <li><Tag size={17} /> <span><strong>dès 230 DH</strong> par jour</span></li>
          <li><Percent size={17} /> <span><strong>-10 %</strong> dès 7 jours, <strong>-15 %</strong> dès 14</span></li>
          <li><Plane size={17} /> <span>Remise à <strong>l'aéroport Ménara</strong></span></li>
          <li><Clock3 size={17} /> <span>Lun–sam <strong>10h–21h</strong>, dim 12h–18h</span></li>
        </ul>
      </section>
    </main>
  );
}
