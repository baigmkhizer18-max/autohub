-- =============================================================================
-- Migration 002: Remove excluded luxury brands & prevent duplicate listings
-- AUTO HUB
-- =============================================================================

-- 1. Remove only Ferrari, Lamborghini, and Range Rover listings (and their images)
DELETE FROM public.car_images
WHERE car_id IN (
  SELECT id FROM public.cars
  WHERE LOWER(TRIM(brand)) IN ('ferrari', 'lamborghini', 'range rover')
);

DELETE FROM public.cars
WHERE LOWER(TRIM(brand)) IN ('ferrari', 'lamborghini', 'range rover');

-- 2. Ensure Toyota Mark X 250G and Toyota Mark X 300G exist as separate listings
INSERT INTO public.cars (
  title, slug, brand, model, year, price, mileage, engine_capacity,
  fuel_type, transmission, body_type, exterior_color, interior_color,
  condition, registration_city, description, features, status, is_featured, is_demo
)
VALUES
  (
    'Toyota Mark X 250G 2007',
    'toyota-mark-x-250g-2007',
    'Toyota', 'Mark X 250G', 2007, 4850000, 98500, '2500 cc',
    'Petrol', 'Automatic', 'Sedan', 'Silver Metallic', 'Beige Fabric & Wood Trim',
    'Used', 'Lahore',
    'Demonstration Listing: 2007 Toyota Mark X 250G (GRX120) powered by the 2.5L 4GR-FSE V6 engine.',
    ARRAY['2.5L 4GR-FSE V6 Engine','Rear-Wheel Drive (RWD)','6-Speed Automatic Transmission','Projector HID Headlamps','Dual-Zone Climate Control'],
    'Available', TRUE, TRUE
  ),
  (
    'Toyota Mark X 300G 2008',
    'toyota-mark-x-300g-2008',
    'Toyota', 'Mark X 300G', 2008, 6250000, 86400, '3000 cc',
    'Petrol', 'Automatic', 'Sedan', 'Silver Metallic', 'Black Leather & Wood Trim',
    'Used', 'Lahore',
    'Demonstration Listing: 2008 Toyota Mark X 300G Premium (GRX121) featuring the 3.0L 3GR-FSE V6 engine.',
    ARRAY['3.0L 3GR-FSE V6 Engine','Rear-Wheel Drive (RWD)','6-Speed Tiptronic Automatic','300G Premium Trim','Adaptive Front Lighting (AFS)'],
    'Available', TRUE, TRUE
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. Prevent future duplicate (brand, model, year) listings at the database level
CREATE UNIQUE INDEX IF NOT EXISTS idx_cars_unique_brand_model_year
  ON public.cars (LOWER(TRIM(brand)), LOWER(TRIM(model)), year);
