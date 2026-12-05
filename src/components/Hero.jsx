import React, { useState } from 'react';
import { ArrowRight, Calendar, ChevronDown, MapPin } from 'lucide-react';
import { HERO_IMAGE, LOCATIONS, WHATSAPP_NUMBER } from '../data/jet';

const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = new Date();

export default function Hero({ onSearch }) {
  const [form, setForm] = useState({
    locationId: LOCATIONS[1].id,
    pickup: iso(addDays(today, 1)),
    returnDate: iso(addDays(today, 5)),
  });
  const [error, setError] = useState('');

  const update = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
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

  const groups = [...new Set(LOCATIONS.map((l) => l.group))];

  return (
    <main id="top">
      <section className="hero">
        <img className="hero-image" src={HERO_IMAGE} alt="Voiture de location devant la Koutoubia à Marrakech" />
        <div className="hero-scrim" />

        <div className="hero-content page-shell">
          <p className="eyebrow">Marrakech · Aéroport Ménara · 7j/7</p>
          <h1>
            Votre voiture à Marrakech,<br />prix affiché, réservée en 2 minutes.
          </h1>
          <p className="hero-copy">
            20 modèles de la citadine au SUV 7 places. Voyez le prix total tout de suite, choisissez votre point Jet et confirmez sur WhatsApp.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#fleet">
              Voir les 20 modèles <ArrowRight size={17} />
            </a>
            <a
              className="wa-pill-button"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Bonjour Jet Location, je souhaite vérifier une disponibilité.')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp direct
            </a>
          </div>
          <div className="hero-proof">
            <span><strong>dès 230 DH</strong> / jour</span>
            <span><strong>-15 %</strong> dès 14 jours</span>
            <span><strong>Ménara</strong> remise aéroport</span>
          </div>
        </div>
      </section>

      <section className="booking-wrap page-shell" id="book" aria-label="Calculer le prix">
        <form className="booking-form" onSubmit={submit} noValidate>
          <div className="field location-field">
            <label htmlFor="locationId">Point de prise en charge</label>
            <div className="input-shell">
              <MapPin size={18} aria-hidden="true" />
              <select id="locationId" name="locationId" value={form.locationId} onChange={update}>
                {groups.map((g) => (
                  <optgroup key={g} label={g}>
                    {LOCATIONS.filter((l) => l.group === g).map((l) => (
                      <option key={l.id} value={l.id}>{l.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <ChevronDown size={15} aria-hidden="true" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="pickup">Départ</label>
            <div className="input-shell">
              <Calendar size={18} aria-hidden="true" />
              <input id="pickup" name="pickup" type="date" min={iso(today)} value={form.pickup} onChange={update} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="returnDate">Retour</label>
            <div className="input-shell">
              <Calendar size={18} aria-hidden="true" />
              <input id="returnDate" name="returnDate" type="date" min={form.pickup} value={form.returnDate} onChange={update} />
            </div>
          </div>

          <button className="search-button" type="submit">
            <span>Voir les prix</span>
            <ArrowRight size={17} />
          </button>

          {error && <p className="form-error" role="alert">{error}</p>}
        </form>
      </section>
    </main>
  );
}
