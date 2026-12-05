import React from 'react';
import { ArrowRight, Car, CheckCircle, MapPin } from 'lucide-react';

const STEPS = [
  {
    icon: MapPin,
    title: 'Choisissez dates & point Jet',
    copy: "Aéroport Ménara, agence ou livraison à votre riad : indiquez vos dates et voyez les voitures libres."
  },
  {
    icon: Car,
    title: 'Sélectionnez votre voiture',
    copy: 'Comparez les 20 modèles avec le prix total, remise longue durée et options compris.'
  },
  {
    icon: CheckCircle,
    title: 'Confirmez et roulez',
    copy: 'Votre demande arrive complète sur WhatsApp. Jet confirme et la voiture vous attend.'
  }
];

export default function HowItWorks() {
  return (
    <section className="steps-section page-shell" id="how-it-works">
      <h2>Simple du début à la route.</h2>

      <div className="steps-track">
        {STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div className="step" key={step.title}>
              <div className="step-icon">
                <Icon size={23} />
              </div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="road-cta">
        <div>
          <p>Prochaine étape à Marrakech</p>
          <h2>Votre voiture est prête.</h2>
        </div>
        <a className="light-button" href="#book">
          Calculer mon prix
          <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}
