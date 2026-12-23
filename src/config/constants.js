export const BRAND_NAME_PLACEHOLDER =
  import.meta.env.VITE_APP_NAME || 'AUTOHUB';

export const TAGLINE = 'FIND YOUR DRIVE. LIVE YOUR DREAM.';

export const DEFAULT_WHATSAPP =
  import.meta.env.VITE_WHATSAPP_NUMBER || '923000000000';

export const DEFAULT_PHONE =
  import.meta.env.VITE_CONTACT_PHONE || '+92 300 0000000';

export const DEFAULT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'sales@autohub-placeholder.com';

export const CAR_BRANDS = [
  { name: 'Mercedes-Benz', country: 'Germany', tagline: 'Luxury, Heritage & Innovation' },
  { name: 'BMW', country: 'Germany', tagline: 'The Ultimate Driving Machine' },
  { name: 'Audi', country: 'Germany', tagline: 'Vorsprung durch Technik' },
  { name: 'Porsche', country: 'Germany', tagline: 'Precision Sports Engineering' },
  { name: 'Toyota', country: 'Japan', tagline: 'Reliability & Resale Excellence' },
  { name: 'Honda', country: 'Japan', tagline: 'Precision Engineering & Comfort' },
  { name: 'Lexus', country: 'Japan', tagline: 'Executive Craftsmanship' },
  { name: 'Hyundai', country: 'South Korea', tagline: 'Smart Mobility & Refinement' },
  { name: 'Kia', country: 'South Korea', tagline: 'Modern Design & Crossover Leadership' },
  { name: 'Nissan', country: 'Japan', tagline: 'Innovation That Excites' },
  { name: 'Suzuki', country: 'Japan', tagline: 'Everyday Efficiency & Practicality' },
  { name: 'MG', country: 'United Kingdom / China', tagline: 'Contemporary Tech & Value' },
];

export const BODY_TYPES = [
  'Sedan',
  'SUV',
  'Hatchback',
  'Crossover',
  'MPV',
  'Coupe',
  'Pickup',
];

export const FUEL_TYPES = ['Petrol', 'Diesel', 'Hybrid', 'Electric', 'CNG'];

export const TRANSMISSIONS = ['Automatic', 'Manual', 'CVT', 'DCT'];

export const CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Sialkot',
];

export const VEHICLE_STATUSES = ['Available', 'Reserved', 'Sold'];
