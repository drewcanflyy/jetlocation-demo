import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Briefcase, CalendarDays, Fuel, Search, Settings2, SlidersHorizontal, Users, X } from 'lucide-react';
import { CATEGORIES, discountFor } from '../data/jet';
import { daysBetween, fmt, frDate, useReveal } from '../lib';

export default function Fleet({ cars, trip, onToggleAvailability, onSelectCar }) {
  const [filter, setFilter] = useState('all');
  const [transmission, setTransmission] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('popular');
  const [agencyMode, setAgencyMode] = useState(false);

  const days = daysBetween(trip.pickup, trip.returnDate);
  const disc = discountFor(days);

  const counts = useMemo(() => {
    const m = { all: cars.length };
    cars.forEach((c) => { m[c.category] = (m[c.category] || 0) + 1; });
    return m;
  }, [cars]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = cars.filter((c) =>
      (filter === 'all' || c.category === filter) &&
      (transmission === 'all' || c.transmission === transmission) &&
      (!q || `${c.name} ${c.categoryLabel} ${c.transmission}`.toLowerCase().includes(q))
    );
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sort === 'popular') list = [...list].sort((a, b) => (b.popular - a.popular) || (b.available - a.available) || (a.pricePerDay - b.pricePerDay));
    return list;
  }, [cars, filter, transmission, query, sort]);

  useReveal([visible]);

  const reset = () => { setFilter('all'); setTransmission('all'); setQuery(''); };
  const availableCount = cars.filter((c) => c.available).length;

  return (
    <section id="fleet" className="fleet-section shell">
      <div className="section-head">
        <div>
          <p className="eyebrow">La flotte Jet</p>
          <h2>{availableCount} voitures libres. Le prix est déjà calculé.</h2>
        </div>
        <a className="trip-chip" href="#book">
          <CalendarDays size={16} />
          <span>{frDate(trip.pickup)} → {frDate(trip.returnDate)}</span>
          <strong>{days} jour{days > 1 ? 's' : ''}</strong>
          {disc > 0 && <em>-{Math.round(disc * 100)} %</em>}
          <span className="trip-edit">Modifier</span>
        </a>
      </div>

      <div className="fleet-controls">
        <div className="chips" role="group" aria-label="Filtrer par catégorie">
          {CATEGORIES.map((f) => (
            <button
              key={f.id}
              type="button"
              className={filter === f.id ? 'chip is-on' : 'chip'}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label} <span className="chip-count">{counts[f.id] || 0}</span>
            </button>
          ))}
        </div>

        <div className="fleet-toolbar">
          <label className="fleet-search">
            <Search size={16} aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Clio, Duster, automatique…" aria-label="Rechercher un modèle" />
          </label>
          <div className="seg" role="group" aria-label="Boîte de vitesse">
            {[['all', 'Toutes'], ['Manuelle', 'Manuelle'], ['Automatique', 'Auto']].map(([v, l]) => (
              <button key={v} type="button" className={transmission === v ? 'is-on' : ''} aria-pressed={transmission === v} onClick={() => setTransmission(v)}>{l}</button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier">
            <option value="popular">Les plus demandées</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>
          <button
            type="button"
            className={agencyMode ? 'agency-toggle is-on' : 'agency-toggle'}
            onClick={() => setAgencyMode((v) => !v)}
            aria-pressed={agencyMode}
          >
            <SlidersHorizontal size={15} /> Espace agence
          </button>
        </div>

        {agencyMode && (
          <p className="agency-hint">
            <strong>Vue agence (démo).</strong> Touchez le badge d'une voiture pour la passer en « Réservée ». Le client le voit tout de suite, sans appel ni message.
          </p>
        )}
      </div>

      <div className="fleet-grid">
        {visible.map((car, i) => {
          const total = Math.round(car.pricePerDay * days * (1 - disc));
          return (
            <article key={car.id} className={car.available ? 'car-card' : 'car-card is-off'} data-reveal style={{ '--i': i % 3 }}>
              <div className="car-media">
                <img src={car.image} srcSet={car.srcSet} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" width="640" height="480" alt={`${car.name} ou similaire`} loading="lazy" decoding="async" />
                {car.popular && <span className="flag">Très demandée</span>}
                <button
                  type="button"
                  onClick={() => agencyMode && onToggleAvailability(car.id)}
                  className={`status ${car.available ? 'on' : 'off'} ${agencyMode ? 'editable' : ''}`}
                  aria-label={agencyMode ? `${car.name} : ${car.available ? 'disponible' : 'réservée'}, changer` : undefined}
                  tabIndex={agencyMode ? 0 : -1}
                >
                  <span className="status-dot" />
                  {car.available ? 'Disponible' : 'Réservée'}
                </button>
              </div>

              <div className="car-body">
                <div className="car-title">
                  <h3>{car.name}</h3>
                  <span className="car-cat">{car.categoryLabel}</span>
                </div>

                <ul className="car-specs" aria-label="Caractéristiques">
                  <li><Settings2 size={14} /> {car.transmission === 'Automatique' ? 'Auto' : 'Manuelle'}</li>
                  <li><Fuel size={14} /> {car.fuel}</li>
                  <li><Users size={14} /> {car.seats}</li>
                  <li><Briefcase size={14} /> {car.bags}</li>
                </ul>

                <div className="car-foot">
                  <div className="car-price">
                    <span className="per-day"><strong>{car.pricePerDay}</strong> DH/j</span>
                    <span className="total-line">{fmt(total)} DH pour {days} j</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-dark car-cta"
                    disabled={!car.available}
                    onClick={() => onSelectCar(car)}
                    aria-label={car.available ? `Réserver la ${car.name}` : `${car.name} réservée`}
                  >
                    {car.available ? <>Réserver <ArrowUpRight size={16} /></> : 'Réservée'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="empty">
          <p><strong>Aucun modèle ne correspond.</strong> Essayez une autre catégorie ou une autre boîte.</p>
          <button type="button" className="btn btn-ghost" onClick={reset}><X size={15} /> Effacer les filtres</button>
        </div>
      )}
    </section>
  );
}
