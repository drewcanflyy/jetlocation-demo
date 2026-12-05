import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Fleet from './components/Fleet';
import WhyUs from './components/WhyUs';
import Points from './components/Points';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import MobileBar from './components/MobileBar';
import BookingDialog from './components/BookingDialog';
import { FLEET } from './data/jet';
import { addDays, iso, useReveal } from './lib';

export default function App() {
  const [cars, setCars] = useState(FLEET);
  const [trip, setTrip] = useState({
    locationId: 'rak',
    pickup: iso(addDays(new Date(), 1)),
    returnDate: iso(addDays(new Date(), 5)),
  });
  const [bookingCar, setBookingCar] = useState(null);
  useReveal();

  const toggleAvailability = (id) =>
    setCars((prev) => prev.map((c) => (c.id === id ? { ...c, available: !c.available } : c)));

  const openBooking = (car) => setBookingCar(car || cars.find((c) => c.available));

  return (
    <>
      <a className="skip-link" href="#fleet">Aller aux voitures</a>
      <div className="demo-ribbon">
        <span className="dot" /> Aperçu préparé pour Jet Location · tarifs indicatifs, à remplacer par votre grille
      </div>
      <Header onBook={() => openBooking()} />
      <Hero
        trip={trip}
        onSearch={(t) => {
          setTrip(t);
          document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />
      <Fleet
        cars={cars}
        trip={trip}
        onToggleAvailability={toggleAvailability}
        onSelectCar={openBooking}
      />
      <WhyUs />
      <HowItWorks onBook={() => openBooking()} />
      <Points
        onPick={(locationId) => {
          setTrip((t) => ({ ...t, locationId }));
          openBooking();
        }}
      />
      <FAQ />
      <Footer />
      <MobileBar onBook={() => openBooking()} />
      {bookingCar && (
        <BookingDialog
          key={bookingCar.id}
          cars={cars}
          initialCar={bookingCar}
          trip={trip}
          onTripChange={setTrip}
          onClose={() => setBookingCar(null)}
        />
      )}
    </>
  );
}
