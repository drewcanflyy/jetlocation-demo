import React from 'react';
import { Check, Clock, MessageCircle, Plane, Tag } from 'lucide-react';

export default function WhyUs() {
  return (
    <section className="experience-section" id="experience">
      <div className="page-shell">
        <div className="experience-heading">
          <h2>Jet dima m3ak.</h2>
          <p>Une agence de Marrakech, des prix clairs et une vraie personne qui répond sur WhatsApp, sans plateforme à commission.</p>
        </div>

        <div className="experience-grid">
          <div className="experience-tile experience-main">
            <div className="tile-icon"><Tag size={24} /></div>
            <div>
              <h3>Le prix, avant de demander.</h3>
              <p>Le client voit le tarif par jour, la remise longue durée et le total avec options. Il arrive sur WhatsApp déjà décidé.</p>
            </div>
            <div className="price-demo" aria-hidden="true">
              <span>Citadine à partir de</span>
              <strong>230 DH/j</strong>
              <div><Check size={16} /> -10 % dès 7 jours</div>
            </div>
          </div>

          <div className="experience-tile experience-dark">
            <Plane size={30} />
            <h3>Aéroport Ménara</h3>
            <p>Remise et retour à l'aéroport de Marrakech, avec le numéro de vol transmis dans la demande.</p>
          </div>

          <div className="experience-tile experience-blue">
            <MessageCircle size={30} />
            <h3>Demande complète</h3>
            <p>Modèle, dates, heure, point de remise, options et total : Jet reçoit tout dans un seul message.</p>
          </div>

          <div className="experience-tile experience-wide">
            <div>
              <div className="wide-icons"><Clock size={28} /></div>
              <h3>Ouvert 7j/7 : lundi–samedi 10h–21h, dimanche 12h–18h.</h3>
            </div>
            <p>Agence au 20 Bd Allal Al Fassi, avec des points Jet à Agadir, Casablanca, Essaouira et Ouarzazate pour les allers simples.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
