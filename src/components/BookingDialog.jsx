import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronDown, Clock3, MapPin, Plane, X } from 'lucide-react';
import { EXTRAS, LOCATIONS, WHATSAPP_NUMBER, discountFor } from '../data/jet';
import { addDays, daysBetween, fmt, frDate, iso } from '../lib';

const today = new Date();

export default function BookingDialog({ cars, initialCar, trip, onTripChange, onClose }) {
  const available = cars.filter((c) => c.available);
  const [carId, setCarId] = useState(initialCar?.id || available[0]?.id);
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnId, setReturnId] = useState(trip.locationId);
  const [extras, setExtras] = useState([]);
  const [name, setName] = useState('');
  const [flight, setFlight] = useState('');
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [closing, setClosing] = useState(false);
  const [sent, setSent] = useState(false);
  const panelRef = useRef(null);
  const openerRef = useRef(typeof document !== 'undefined' ? document.activeElement : null);

  const close = () => { setClosing(true); setTimeout(onClose, 200); };

  useEffect(() => {
    const opener = openerRef.current;
    const onKey = (e) => {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab' || !panelRef.current) return;
      // Piège le focus dans le panneau (WCAG : Modal Dialog Focus)
      const f = [...panelRef.current.querySelectorAll('a[href], button:not([disabled]), input, select, summary, [tabindex]:not([tabindex="-1"])')]
        .filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { pickup, returnDate, locationId } = trip;
  const setTrip = (patch) => onTripChange({ ...trip, ...patch });

  const car = cars.find((c) => c.id === carId) || available[0];
  const pickLoc = LOCATIONS.find((l) => l.id === locationId);
  const retLoc = LOCATIONS.find((l) => l.id === returnId);
  const isAirport = /aéroport/i.test(pickLoc.label);

  const q = useMemo(() => {
    const days = daysBetween(pickup, returnDate);
    const base = days * car.pricePerDay;
    const rate = discountFor(days);
    const disc = Math.round(base * rate);
    const extrasCost = EXTRAS.filter((e) => extras.includes(e.id)).reduce((s, e) => s + e.perDay * days + e.flat, 0);
    const delivery = pickLoc.fee + retLoc.fee;
    return { days, base, rate, disc, extrasCost, delivery, total: base - disc + extrasCost + delivery };
  }, [pickup, returnDate, car, extras, pickLoc, retLoc]);

  const toggleExtra = (id) => setExtras((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const message = [
    'Bonjour Jet Location, je souhaite réserver :',
    `🚗 ${car.name} (${car.categoryLabel}, ${car.transmission})`,
    `📍 Départ : ${pickLoc.label}, ${frDate(pickup)} à ${pickupTime}`,
    `📍 Retour : ${retLoc.label}, ${frDate(returnDate)}`,
    `📅 Durée : ${q.days} jour${q.days > 1 ? 's' : ''}`,
    extras.length ? `➕ Options : ${EXTRAS.filter((e) => extras.includes(e.id)).map((e) => e.label).join(', ')}` : null,
    flight ? `✈️ Vol : ${flight}` : null,
    `💰 Total estimé : ${fmt(q.total)} DH`,
    name ? `Nom : ${name}` : null,
    'Est-ce disponible ?',
  ].filter(Boolean).join('\n');

  // Si le client modifie sa demande après l'envoi, on réaffiche le bouton
  useEffect(() => { setSent(false); }, [message]);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className={`drawer-backdrop ${closing ? 'is-closing' : ''}`}
      role="presentation"
      onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabIndex={-1} ref={panelRef}>
        <header className="drawer-head">
          <div className="drawer-car">
            <img src={car.image} alt="" />
            <div>
              <p className="eyebrow">{car.categoryLabel} · {car.transmission}</p>
              <h2 id="drawer-title">{car.name} <span>ou similaire</span></h2>
            </div>
          </div>
          <button className="icon-btn" type="button" onClick={close} aria-label="Fermer"><X size={18} /></button>
        </header>

        <div className="drawer-body">
          <section className="d-section">
            <label className="d-label" htmlFor="d-car">Modèle</label>
            <div className="select-shell">
              <select id="d-car" className="d-input" value={car.id} onChange={(e) => setCarId(e.target.value)}>
                {available.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.pricePerDay} DH/j</option>)}
              </select>
              <ChevronDown size={15} className="chev" aria-hidden="true" />
            </div>
          </section>

          <section className="d-section">
            <h3 className="d-title"><CalendarDays size={16} /> Dates</h3>
            <div className="d-grid d-grid-3">
              <div>
                <label className="d-label" htmlFor="d-pickup">Départ</label>
                <input id="d-pickup" className="d-input" type="date" min={iso(today)} value={pickup}
                  onChange={(e) => {
                    const v = e.target.value;
                    setTrip({ pickup: v, returnDate: returnDate <= v ? iso(addDays(new Date(`${v}T12:00`), 1)) : returnDate });
                  }} />
              </div>
              <div>
                <label className="d-label" htmlFor="d-time"><Clock3 size={12} /> Heure</label>
                <input id="d-time" className="d-input" type="time" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} />
              </div>
              <div>
                <label className="d-label" htmlFor="d-return">Retour</label>
                <input id="d-return" className="d-input" type="date" min={iso(addDays(new Date(`${pickup}T12:00`), 1))} value={returnDate} onChange={(e) => setTrip({ returnDate: e.target.value })} />
              </div>
            </div>
            <p className="d-readable" aria-live="polite">
              {frDate(pickup)} à {pickupTime} → {frDate(returnDate)} · <strong>{q.days} jour{q.days > 1 ? 's' : ''}</strong>
            </p>
            {q.days < 7 && (
              <button type="button" className="nudge" onClick={() => setTrip({ returnDate: iso(addDays(new Date(`${pickup}T12:00`), 7)) })}>
                Passer à 7 jours et profiter de -10 % →
              </button>
            )}
          </section>

          <section className="d-section">
            <h3 className="d-title"><MapPin size={16} /> Lieux</h3>
            <div className="d-grid">
              <div>
                <label className="d-label" htmlFor="d-from">Prise en charge</label>
                <div className="select-shell">
                  <select id="d-from" className="d-input" value={locationId} onChange={(e) => { setTrip({ locationId: e.target.value }); }}>
                    {LOCATIONS.map((l) => <option key={l.id} value={l.id}>{l.label}{l.fee ? ` (+${l.fee} DH)` : ''}</option>)}
                  </select>
                  <ChevronDown size={15} className="chev" aria-hidden="true" />
                </div>
              </div>
              <div>
                <label className="d-label" htmlFor="d-to">Retour</label>
                <div className="select-shell">
                  <select id="d-to" className="d-input" value={returnId} onChange={(e) => setReturnId(e.target.value)}>
                    {LOCATIONS.map((l) => <option key={l.id} value={l.id}>{l.label}{l.fee ? ` (+${l.fee} DH)` : ''}</option>)}
                  </select>
                  <ChevronDown size={15} className="chev" aria-hidden="true" />
                </div>
              </div>
            </div>
            {isAirport && (
              <div className="d-inline-field">
                <Plane size={16} />
                <input className="d-input" value={flight} onChange={(e) => setFlight(e.target.value)} placeholder="N° de vol, ex. AT 805 (facultatif)" aria-label="Numéro de vol" autoCapitalize="characters" autoComplete="off" />
              </div>
            )}
          </section>

          <section className="d-section">
            <h3 className="d-title">Options</h3>
            <div className="extras">
              {EXTRAS.map((e) => {
                const on = extras.includes(e.id);
                return (
                  <button type="button" key={e.id} className={on ? 'extra is-on' : 'extra'} onClick={() => toggleExtra(e.id)} aria-pressed={on}>
                    <span className="tick">{on && <Check size={12} strokeWidth={3} />}</span>
                    <span className="extra-label">{e.label}</span>
                    <span className="extra-price">{e.note || `+${e.perDay} DH/j`}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="d-section">
            <label className="d-label" htmlFor="d-name">Votre nom</label>
            <input id="d-name" className="d-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex. Salma Benjelloun" autoComplete="name" />
            <details className="wa-preview">
              <summary>Voir le message que Jet va recevoir</summary>
              <pre>{message}</pre>
            </details>
          </section>
        </div>

        <footer className="drawer-foot">
          <button type="button" className="total-toggle" onClick={() => setShowBreakdown((v) => !v)} aria-expanded={showBreakdown}>
            <span>
              <span className="total-label">Total estimé · {q.days} j</span>
              <strong className="total-amount">{fmt(q.total)} DH</strong>
            </span>
            <span className="total-detail">{showBreakdown ? 'Masquer' : 'Détail'} <ChevronDown size={14} className={showBreakdown ? 'flip' : ''} /></span>
          </button>

          {showBreakdown && (
            <dl className="breakdown">
              <div><dt>{car.pricePerDay} DH × {q.days} j</dt><dd>{fmt(q.base)} DH</dd></div>
              {q.disc > 0 && <div className="good"><dt>Remise longue durée -{Math.round(q.rate * 100)} %</dt><dd>-{fmt(q.disc)} DH</dd></div>}
              {q.extrasCost > 0 && <div><dt>Options</dt><dd>{fmt(q.extrasCost)} DH</dd></div>}
              <div><dt>Livraison et retour</dt><dd>{q.delivery ? `${fmt(q.delivery)} DH` : 'Offert'}</dd></div>
            </dl>
          )}

          {sent ? (
            <div className="sent" role="status">
              <span className="sent-icon"><Check size={18} strokeWidth={3} /></span>
              <div>
                <strong>Demande ouverte dans WhatsApp</strong>
                <p>Appuyez sur « Envoyer » dans WhatsApp. Jet vous répond avec la confirmation.</p>
              </div>
              <a className="sent-retry" href={waHref} target="_blank" rel="noopener noreferrer">Rouvrir</a>
            </div>
          ) : (
            <a className="btn btn-wa wa-cta" href={waHref} target="_blank" rel="noopener noreferrer" onClick={() => setSent(true)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.49-8.42"/></svg>
            Envoyer la demande à Jet
            </a>
          )}
          <p className="fine">Jet confirme la disponibilité et le prix avant toute réservation. Aucun paiement en ligne.</p>
        </footer>
      </aside>
    </div>
  );
}
