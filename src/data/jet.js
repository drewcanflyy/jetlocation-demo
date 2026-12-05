// Jet Location — données publiques reprises de jetlocationvoiture.com (déc. 2026).
// Les tarifs sont INDICATIFS pour la démo : à remplacer par la grille réelle de Jet.
export const BRAND = "Jet Location";
export const WHATSAPP_NUMBER = "212638152401";
export const PHONE_DISPLAY = "+212 638 152 401";
export const EMAIL = "contact@jetlocationvoiture.com";
export const ADDRESS = "20 Bd Allal Al Fassi, Marrakech 40000";
export const MAPS_URL = "https://www.google.com/maps/search/?api=1&query=20+Bd+Allal+Al+Fassi+Marrakech";
export const HOURS = [
  { days: "Lundi – Samedi", time: "10:00 – 21:00" },
  { days: "Dimanche", time: "12:00 – 18:00" },
];

// Images servies via l'optimiseur Next.js du site Jet (≈40 Ko au lieu de 190 Ko)
const OPT = (path, w) => `https://jetlocationvoiture.com/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=75`;
export const optimized = (path, widths = [640, 750, 1080]) => ({
  src: OPT(path, widths[0]),
  srcSet: widths.map((w) => `${OPT(path, w)} ${w}w`).join(', '),
});
const IMG = (slug) => optimized(`/assets/cars/models/${slug}-editorial-v1.webp`);
export const HERO_IMAGE = "https://jetlocationvoiture.com/assets/hero-desktop-v4-served.webp";

// Points Jet publiés sur le site + supplément de livraison indicatif (DH)
export const LOCATIONS = [
  { id: "agence", label: "Agence Jet · Bd Allal Al Fassi", group: "Marrakech", fee: 0 },
  { id: "rak", label: "Aéroport Marrakech-Ménara (RAK)", group: "Marrakech", fee: 0 },
  { id: "gueliz", label: "Marrakech · Hôtel / Riad (livraison)", group: "Marrakech", fee: 0 },
  { id: "portes", label: "Les Portes de Marrakech", group: "Marrakech", fee: 50 },
  { id: "ain-itti", label: "BIM / Aïn Itti", group: "Marrakech", fee: 50 },
  { id: "tamensourt", label: "Tamensourt", group: "Marrakech", fee: 100 },
  { id: "ess", label: "Aéroport Essaouira Mogador (ESU)", group: "Aéroports", fee: 400 },
  { id: "aga", label: "Aéroport Agadir Al Massira (AGA)", group: "Aéroports", fee: 600 },
  { id: "cmn", label: "Aéroport Casablanca Mohammed V (CMN)", group: "Aéroports", fee: 600 },
  { id: "ouarzazate", label: "Ouarzazate · Zagora · Tinghir", group: "Destinations", fee: 500 },
  { id: "essaouira", label: "Essaouira ville", group: "Destinations", fee: 400 },
];

export const CATEGORIES = [
  { id: "all", label: "Toutes" },
  { id: "citadine", label: "Citadine" },
  { id: "compacte", label: "Compacte" },
  { id: "familiale", label: "Familiale" },
  { id: "suv", label: "SUV" },
  { id: "utilitaire", label: "Utilitaire" },
];

const car = (slug, name, category, price, o = {}) => ({
  id: slug,
  name,
  category,
  categoryLabel: CATEGORIES.find((c) => c.id === category).label,
  transmission: o.auto ? "Automatique" : "Manuelle",
  fuel: o.fuel || "Diesel",
  seats: o.seats || 5,
  bags: o.bags || 2,
  pricePerDay: price,
  available: o.available ?? true,
  popular: !!o.popular,
  image: IMG(slug).src,
  srcSet: IMG(slug).srcSet,
});

export const FLEET = [
  car("dacia-sandero", "Dacia Sandero", "citadine", 250, { popular: true }),
  car("renault-clio", "Renault Clio", "citadine", 280, { popular: true }),
  car("hyundai-i10", "Hyundai i10", "citadine", 230, { fuel: "Essence", bags: 1 }),
  car("kia-picanto", "Kia Picanto", "citadine", 230, { fuel: "Essence", bags: 1, auto: true }),
  car("hyundai-i20", "Hyundai i20", "citadine", 270, { fuel: "Essence" }),
  car("citroen-c3", "Citroën C3", "citadine", 270),
  car("peugeot-208", "Peugeot 208", "citadine", 290, { available: false }),
  car("dacia-logan", "Dacia Logan", "compacte", 260, { bags: 3 }),
  car("citroen-c-elysee", "Citroën C-Elysée", "compacte", 290, { bags: 3 }),
  car("fiat-tipo", "Fiat Tipo", "compacte", 320, { bags: 3 }),
  car("peugeot-308", "Peugeot 308", "compacte", 380, { bags: 3, auto: true }),
  car("renault-megane", "Renault Mégane", "compacte", 380, { bags: 3, auto: true }),
  car("dacia-jogger", "Dacia Jogger", "familiale", 420, { seats: 7, bags: 3, popular: true }),
  car("dacia-duster", "Dacia Duster", "suv", 400, { bags: 3, popular: true }),
  car("renault-captur", "Renault Captur", "suv", 420, { bags: 3, auto: true }),
  car("peugeot-2008", "Peugeot 2008", "suv", 450, { bags: 3, auto: true }),
  car("kia-sportage", "Kia Sportage", "suv", 600, { bags: 4, auto: true }),
  car("hyundai-tucson", "Hyundai Tucson", "suv", 600, { bags: 4, auto: true, available: false }),
  car("citroen-berlingo", "Citroën Berlingo", "utilitaire", 400, { bags: 6 }),
  car("renault-kangoo", "Renault Kangoo", "utilitaire", 400, { bags: 6 }),
];

// Options (DH) — indicatif
export const EXTRAS = [
  { id: "driver", label: "Conducteur additionnel", perDay: 0, flat: 0, note: "Offert" },
  { id: "baby", label: "Siège bébé / rehausseur", perDay: 30, flat: 0 },
  { id: "full", label: "Assurance tous risques (franchise réduite)", perDay: 80, flat: 0 },
  { id: "wifi", label: "Wi-Fi 4G embarqué", perDay: 40, flat: 0 },
];

// Tarif dégressif
export function discountFor(days) {
  if (days >= 14) return 0.15;
  if (days >= 7) return 0.1;
  return 0;
}

export const FAQS = [
  {
    q: "Quels documents faut-il pour louer chez Jet ?",
    a: "Un permis de conduire valide et une pièce d'identité (CIN ou passeport) au nom du conducteur principal. Une caution est demandée selon la catégorie du véhicule ; son montant vous est communiqué avant la confirmation.",
  },
  {
    q: "Puis-je récupérer la voiture à l'aéroport Marrakech-Ménara ?",
    a: "Oui. Choisissez « Aéroport Marrakech-Ménara » comme point de prise en charge et indiquez votre numéro de vol dans le message WhatsApp : Jet confirme l'heure et le lieu exact du rendez-vous.",
  },
  {
    q: "Les prix affichés sont-ils définitifs ?",
    a: "Le prix affiché est le tarif « à partir de » par jour. Le total calculé tient compte de la durée, des options et du point de remise ; Jet le confirme sur WhatsApp avant toute réservation.",
  },
  {
    q: "Y a-t-il un tarif pour les longues durées ?",
    a: "Oui : -10 % à partir de 7 jours et -15 % à partir de 14 jours, appliqués automatiquement dans le calcul.",
  },
  {
    q: "Puis-je rendre la voiture dans une autre ville ?",
    a: "Oui, Jet propose des points à Agadir, Casablanca, Essaouira et Ouarzazate. Un supplément de livraison s'applique et s'affiche dans le calcul.",
  },
];
