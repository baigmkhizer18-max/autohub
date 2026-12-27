export const BRAND_NAME_PLACEHOLDER =
  import.meta.env.VITE_APP_NAME || 'AUTO HUB';

export const TAGLINE = 'Find Your Perfect Drive.';

export const DEFAULT_WHATSAPP =
  import.meta.env.VITE_WHATSAPP_NUMBER || '923001234567';

export const DEFAULT_PHONE =
  import.meta.env.VITE_CONTACT_PHONE || '+92 300 1234567';

export const DEFAULT_EMAIL =
  import.meta.env.VITE_CONTACT_EMAIL || 'sales@autohub.pk';

export const EXCLUDED_BRANDS = new Set([
  'lamborghini',
  'ferrari',
  'porsche',
  'range rover',
  'land rover',
  'rolls-royce',
  'rolls royce',
  'bentley',
  'mclaren',
  'bugatti',
  'aston martin',
  'maserati',
  'bmw',
  'mercedes',
  'mercedes-benz',
  'audi',
  'lexus',
]);

export const CAR_BRANDS = [
  { name: 'Toyota', country: 'Japan', tagline: 'Reliability & Strong Resale Value', short: 'T' },
  { name: 'Honda', country: 'Japan', tagline: 'Refined Performance & Comfort', short: 'H' },
  { name: 'Suzuki', country: 'Japan', tagline: 'Practical Everyday Mobility', short: 'S' },
  { name: 'Hyundai', country: 'South Korea', tagline: 'Modern Design & Smart Features', short: 'HY' },
  { name: 'Kia', country: 'South Korea', tagline: 'Crossover Style & Value', short: 'K' },
  { name: 'Changan', country: 'China', tagline: 'Value-Packed Sedans & SUVs', short: 'C' },
  { name: 'MG', country: 'UK / China', tagline: 'Bold Styling & Turbocharged Tech', short: 'MG' },
  { name: 'Proton', country: 'Malaysia', tagline: 'Smart Compact Engineering', short: 'P' },
];

export const BODY_TYPES = [
  'Sedan',
  'SUV',
  'Hatchback',
  'Crossover',
  'MPV',
  'Van',
];

export const CATEGORIES = [
  'Everyday',
  'Family',
  'Crossover',
  'SUV',
  'Hybrid',
  'Commercial',
  'Executive',
];

export const FUEL_TYPES = ['Petrol', 'Hybrid', 'Diesel', 'CNG', 'Electric'];

export const TRANSMISSIONS = ['Automatic', 'Manual', 'CVT', 'DCT', 'AGS'];

export const CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Sialkot',
  'Gujranwala',
];

export const VEHICLE_STATUSES = ['Available', 'Pending', 'Reserved', 'Sold', 'Rejected'];
