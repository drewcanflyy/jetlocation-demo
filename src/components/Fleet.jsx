import React, { useMemo, useState } from 'react';
import { ArrowRight, Briefcase, Fuel, Search, Settings, SlidersHorizontal, Users } from 'lucide-react';
import { CATEGORIES } from '../data/jet';

export default function Fleet({ cars, onToggleAvailability, onSelectCar }) {
  const [filter, setFilter] = useState('all');
  const [transmission, setTransmission] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('price-asc');
  const [agencyMode, setAgencyMode] = useState(false);

  const visibleCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = cars.filter((c) =>
      (filter === 'all' || c.category === filter) &&
      (transmission === 'all' || c.transmission === transmission) &&
      (!q || `${c.name} ${c.categoryLabel} ${c.transmission}`.toLowerCase().includes(q))
    );
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.pricePerDay - b.pricePerDay);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.pricePerDay - a.pricePerDay);
    if (sort === 'popular') list = [...list].sort((a, b) => b.popular - a.popular);
    return list;
  }, [cars, filter, transmission, query, sort]);

  const availableCount = cars.filter((c) => c.available).length;

  return (
    <section id="fleet" className="fleet-section page-shell">
      <div className="fleet-head">
        <div className="section-intro">
          <h2>20 modèles, prix affichés.</h2>
          <p>
            {availableCount} voitures disponibles sur {cars.length} à Marrakech. Plus besoin d'attendre un devis : le prix est là, la confirmation se fait sur WhatsApp.
          </p>
        </div>

        <button
          type="button"
          className={agencyMode ? 'agency-toggle active' : 'agency-toggle'}
          onClick={() => setAgencyMode((v) => !v)}
        >
          <SlidersHorizontal size={14} />
          {agencyMode ? 'Espace agence actif : cliquez un badge' : 'Espace agence (démo)'}
        </button>
      </div>

      {agencyMode && (
        <p className="agency-hint">
          Côté agence, Jet met à jour la disponibilité en un clic depuis son téléphone. Le client voit tout de suite ce qui est libre.
        </p>
      )}

      <div className="filter-row" role="group" aria-label="Filtrer par catégorie">
        {CATEGORIES.map((f) => (
          <button
            key={f.id}
            type="button"
            className={filter === f.id ? 'filter active' : 'filter'}
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="fleet-toolbar">
        <label className="fleet-search">
          <Search size={16} />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Rechercher un modèle…" />
        </label>
        <select value={transmission} onChange={(e) => setTransmission(e.target.value)} aria-label="Boîte de vitesse">
          <option value="all">Toutes boîtes</option>
          <option value="Manuelle">Manuelle</option>
          <option value="Automatique">Automatique</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier">
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="popular">Les plus demandées</option>
        </select>
      </div>

      <div className="fleet-grid">
        {visibleCars.map((car) => (
          <article key={car.id} className={car.available ? 'car-card' : 'car-card is-off'}>
            <div className="car-media">
              <img src={car.image} alt={`${car.name} ou similaire`} loading="lazy" />
              {car.popular && <span className="popular-pill">Très demandée</span>}
              <button
                type="button"
                onClick={() => agencyMode && onToggleAvailability(car.id)}
                className={`availability-pill ${car.available ? 'on' : 'off'} ${agencyMode ? 'editable' : ''}`}
                title={agencyMode ? 'Changer la disponibilité' : undefined}
                tabIndex={agencyMode ? 0 : -1}
              >
                <span className="availability-dot" />
                {car.available ? 'Disponible' : 'Réservée'}
                {agencyMode && ' ⇄'}
              </button>
            </div>

            <div className="car-details">
              <div>
                <p className="car-type">{car.categoryLabel}</p>
                <h3>{car.name}</h3>
              </div>
              <div className="car-price">
                <span>dès</span>
                <strong>{car.pricePerDay} DH</strong>
                <span>/ jour</span>
              </div>
            </div>

            <div className="car-meta">
              <span><Settings size={15} /> {car.transmission}</span>
              <span><Fuel size={15} /> {car.fuel}</span>
              <span><Users size={15} /> {car.seats} places</span>
              <span><Briefcase size={15} /> {car.bags} valises</span>
            </div>

            <button
              type="button"
              className="text-button"
              disabled={!car.available}
              onClick={() => onSelectCar(car)}
            >
              {car.available ? 'Calculer et réserver' : 'Réservée à ces dates'}
              {car.available && <ArrowRight size={16} />}
            </button>
          </article>
        ))}
        {visibleCars.length === 0 && <p className="empty">Aucun modèle ne correspond à ces filtres.</p>}
      </div>
    </section>
  );
}
