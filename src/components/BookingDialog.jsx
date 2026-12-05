import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Check, Clock, MapPin, X } from 'lucide-react';
import { EXTRAS, LOCATIONS, WHATSAPP_NUMBER, discountFor } from '../data/jet';

const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = new Date();
const frDate = (s) => new Date(`${s}T12:00:00`).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });

export default function BookingDialog({ cars, initialCar, search, onClose }) {
  const available = cars.filter((c) => c.available);
  const [carId, setCarId] = useState(initialCar?.id || available[0]?.id);
  const [pickup, setPickup] = useState(search?.pickup || iso(addDays(today, 1)));
  const [returnDate, setReturnDate] = useState(search?.returnDate || iso(addDays(today, 5)));
  const [pickupTime, setPickupTime] = useState('10:00');
  const [locationId, setLocationId] = useState(search?.locationId || 'rak');
  const [returnId, setReturnId] = useState(search?.locationId || 'rak');
  const [extras, setExtras] = useState([]);
  const [name, setName] = useState('');
  const [flight, setFlight] = useState('');

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const car = cars.find((c) => c.id === carId) || available[0];
  const pickLoc = LOCATIONS.find((l) => l.id === locationId);
  const retLoc = LOCATIONS.find((l) => l.id === returnId);
  const isAirport = /aéroport/i.test(pickLoc.label);

  const q = useMemo(() => {
    const days = Math.max(1, Math.round((new Date(returnDate) - new Date(pickup)) / 86400000) || 1);
    const base = days * car.pricePerDay;
    const disc = Math.round(base * discountFor(days));
    const extrasCost = EXTRAS.filter((e) => extras.includes(e.id)).reduce((s, e) => s + e.perDay * days + e.flat, 0);
    const delivery = pickLoc.fee + retLoc.fee;
    return { days, base, disc, extrasCost, delivery, total: base - disc + extrasCost + delivery };
  }, [returnDate, pickup, car, extras, pickLoc, retLoc]);

  const toggleExtra = (id) => setExtras((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const lines = [
    `Bonjour Jet Location, je souhaite réserver :`,
    `🚗 ${car.name} (${car.categoryLabel}, ${car.transmission})`,
    `📍 Départ : ${pickLoc.label} le ${frDate(pickup)} à ${pickupTime}`,
    `📍 Retour : ${retLoc.label} le ${frDate(returnDate)}`,
    `📅 Durée : ${q.days} jour${q.days > 1 ? 's' : ''}`,
    extras.length ? `➕ Options : ${EXTRAS.filter((e) => extras.includes(e.id)).map((e) => e.label).join(', ')}` : null,
    flight ? `✈️ Vol : ${flight}` : null,
    `💰 Total estimé : ${q.total} DH`,
    name ? `Nom : ${name}` : null,
    `Est-ce disponible ?`,
  ].filter(Boolean).join('\n');

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dialog dialog-wide" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" onClick={onClose} aria-label="Fermer"><X size={18} /></button>

        <div className="dialog-grid">
          <div className="dialog-left">
            <p className="dialog-kicker">{car.categoryLabel} · {car.transmission}</p>
            <h2 id="dialog-title">{car.name} <span className="similar">ou similaire</span></h2>
            <img className="dialog-car" src={car.image} alt={car.name} />

            <label className="d-label">Modèle</label>
            <select className="d-input" value={car.id} onChange={(e) => setCarId(e.target.value)}>
              {available.map((c) => (
                <option key={c.id} value={c.id}>{c.name} · dès {c.pricePerDay} DH/j</option>
              ))}
            </select>

            <div className="d-row">
              <div>
                <label className="d-label"><Calendar size={12} /> Départ</label>
                <input className="d-input" type="date" min={iso(today)} value={pickup}
                  onChange={(e) => { setPickup(e.target.value); if (returnDate <= e.target.value) setReturnDate(iso(addDays(new Date(e.target.value), 1))); }} />
              </div>
              <div>
                <label className="d-label"><Clock size={12} /> Heure</label>
                <input className="d-input" type="time" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} />
              </div>
              <div>
                <label className="d-label"><Calendar size={12} /> Retour</label>
                <input className="d-input" type="date" min={iso(addDays(new Date(pickup), 1))} value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
              </div>
            </div>

            <div className="d-row two">
              <div>
                <label className="d-label"><MapPin size={12} /> Prise en charge</label>
                <select className="d-input" value={locationId} onChange={(e) => setLocationId(e.target.value)}>
                  {LOCATIONS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                </select>
              </div>
              <div>
                <label className="d-label"><MapPin size={12} /> Retour</label>
                <select className="d-input" value={returnId} onChange={(e) => setReturnId(e.target.value)}>
                  {LOCATIONS.map((l) => <option key={l.id} value={l.id}>{l.label}</option>)}
                </select>
              </div>
            </div>

            <label className="d-label">Options</label>
            <div className="extras">
              {EXTRAS.map((e) => (
                <button type="button" key={e.id} className={extras.includes(e.id) ? 'extra on' : 'extra'} onClick={() => toggleExtra(e.id)}>
                  <span className="tick">{extras.includes(e.id) && <Check size={12} />}</span>
                  <span>{e.label}</span>
                  <em>{e.note || `+${e.perDay} DH/j`}</em>
                </button>
              ))}
            </div>
          </div>

          <div className="dialog-right">
            <h3>Votre total</h3>
            <div className="dialog-summary">
              <div><span>{car.pricePerDay} DH × {q.days} j</span><strong>{q.base} DH</strong></div>
              {q.disc > 0 && <div className="good"><span>Remise longue durée (-{Math.round(discountFor(q.days) * 100)} %)</span><strong>-{q.disc} DH</strong></div>}
              {q.extrasCost > 0 && <div><span>Options</span><strong>{q.extrasCost} DH</strong></div>}
              <div><span>Livraison / retour</span><strong>{q.delivery ? `${q.delivery} DH` : 'Offert'}</strong></div>
              <div className="total"><span>Total estimé</span><strong>{q.total} DH</strong></div>
              {q.days < 7 && <p className="nudge">Encore {7 - q.days} jour{7 - q.days > 1 ? 's' : ''} et vous profitez de -10 %.</p>}
            </div>

            <label className="d-label">Votre nom</label>
            <input className="d-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex. Sarah B." />
            {isAirport && (
              <>
                <label className="d-label">N° de vol (facultatif)</label>
                <input className="d-input" value={flight} onChange={(e) => setFlight(e.target.value)} placeholder="Ex. AT 805" />
              </>
            )}

            <a className="dialog-action" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`} target="_blank" rel="noopener noreferrer">
              Envoyer la demande sur WhatsApp
            </a>
            <p className="fine">Jet confirme la disponibilité et le prix final avant la réservation. Aucun paiement en ligne.</p>

            <details className="wa-preview">
              <summary>Voir le message que Jet reçoit</summary>
              <pre>{lines}</pre>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
}
