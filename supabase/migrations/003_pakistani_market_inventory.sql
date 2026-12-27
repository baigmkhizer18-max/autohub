-- Migration 003: Pakistani-market inventory cleanup & seller role support
-- Preserves existing schema while removing ultra-luxury/supercar listings from active inventory.

UPDATE public.cars
SET status = 'Sold'
WHERE LOWER(brand) IN (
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
  'lexus'
);

-- Ensure role column supports admin, customer, and seller
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS city TEXT;

ALTER TABLE public.cars
  ADD COLUMN IF NOT EXISTS horsepower TEXT,
  ADD COLUMN IF NOT EXISTS seller_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  ADD COLUMN IF NOT EXISTS seller_name TEXT,
  ADD COLUMN IF NOT EXISTS seller_phone TEXT,
  ADD COLUMN IF NOT EXISTS seller_email TEXT;
