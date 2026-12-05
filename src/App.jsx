import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Fleet from './components/Fleet';
import WhyUs from './components/WhyUs';
import Points from './components/Points';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyWhatsApp from './components/StickyWhatsApp';
import BookingDialog from './components/BookingDialog';
import { FLEET } from './data/jet';

export default function App() {
  const [cars, setCars] = useState(FLEET);
  const [booking, setBooking] = useState(null); // { search?, car? }

  const toggleAvailability = (id) => {
    setCars((prev) => prev.map((c) => (c.id === id ? { ...c, available: !c.available } : c)));
  };

  return (
    <>
      <div className="demo-ribbon">
        Aperçu gratuit préparé pour Jet Location · tarifs indicatifs, à remplacer par votre grille
      </div>
      <Header />
      <Hero onSearch={(search) => setBooking({ search })} />
      <Fleet
        cars={cars}
        onToggleAvailability={toggleAvailability}
        onSelectCar={(car) => setBooking({ car })}
      />
      <WhyUs />
      <Points onPick={(locationId) => setBooking({ search: { locationId } })} />
      <HowItWorks />
      <FAQ />
      <Footer />
      <StickyWhatsApp />
      {booking && (
        <BookingDialog
          key={JSON.stringify(booking)}
          cars={cars}
          initialCar={booking.car}
          search={booking.search}
          onClose={() => setBooking(null)}
        />
      )}
    </>
  );
}
