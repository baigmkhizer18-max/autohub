-- =============================================================================
-- Demonstration Vehicle Inventory Seed (12 Vehicles) — AUTO HUB
-- Clearly labeled with is_demo = TRUE
-- =============================================================================

INSERT INTO public.cars (
  title, slug, brand, model, year, price, mileage, engine_capacity,
  fuel_type, transmission, body_type, exterior_color, interior_color,
  condition, registration_city, description, features, status, is_featured, is_demo
)
VALUES
  (
    'Toyota Corolla Altis Grande 2022',
    'toyota-corolla-altis-grande-2022',
    'Toyota', 'Corolla Altis Grande', 2022, 6850000, 24500, '1800 cc',
    'Petrol', 'CVT', 'Sedan', 'Attitude Black', 'Beige Leather',
    'Used', 'Lahore',
    'Demonstration Listing: 2022 Toyota Corolla Altis Grande 1.8L Dual VVT-i with 7-speed Sequential Shiftmatic CVT.',
    ARRAY['Sunroof','Cruise Control','Leather Upholstery','Push Start & Smart Entry','Dual SRS Airbags','ABS with EBD','Reverse Camera'],
    'Available', TRUE, TRUE
  ),
  (
    'Honda Civic Oriel 2021',
    'honda-civic-oriel-2021',
    'Honda', 'Civic Oriel', 2021, 6950000, 31200, '1800 cc',
    'Petrol', 'CVT', 'Sedan', 'Crystal Black Pearl', 'Ivory Beige',
    'Used', 'Islamabad',
    'Demonstration Listing: 10th-generation Honda Civic 1.8 i-VTEC Oriel (2021) featuring LED DRLs and electric parking brake.',
    ARRAY['Electric Sunroof','Electric Parking Brake','Brake Hold','Paddle Shifters','Apple CarPlay & Android Auto','Cruise Control'],
    'Available', TRUE, TRUE
  ),
  (
    'Suzuki Alto VXL 2023',
    'suzuki-alto-vxl-2023',
    'Suzuki', 'Alto VXL', 2023, 2890000, 9800, '660 cc',
    'Petrol', 'Automatic', 'Hatchback', 'Solid White', 'Charcoal Fabric',
    'Used', 'Karachi',
    'Demonstration Listing: 2023 Suzuki Alto VXL AGS. Ideal urban hatchback.',
    ARRAY['Auto Gear Shift (AGS)','Dual Airbags','ABS Braking','Power Windows','Keyless Entry'],
    'Available', FALSE, TRUE
  ),
  (
    'Kia Sportage AWD 2022',
    'kia-sportage-awd-2022',
    'Kia', 'Sportage AWD', 2022, 8350000, 22400, '2000 cc',
    'Petrol', 'Automatic', 'SUV', 'Panthera Metal', 'Black Leather',
    'Used', 'Lahore',
    'Demonstration Listing: 2022 Kia Sportage AWD with Dynamax All-Wheel Drive and panoramic glass roof.',
    ARRAY['All-Wheel Drive (AWD)','Panoramic Sunroof','Power Tailgate','Wireless Phone Charger','Electronic Stability Control'],
    'Available', TRUE, TRUE
  ),
  (
    'Hyundai Tucson 2021',
    'hyundai-tucson-2021',
    'Hyundai', 'Tucson', 2021, 7850000, 29500, '2000 cc',
    'Petrol', 'Automatic', 'SUV', 'Fiery Red', 'Beige Two-Tone',
    'Used', 'Islamabad',
    'Demonstration Listing: 2021 Hyundai Tucson Ultimate with panoramic sunroof and 6-speed automatic.',
    ARRAY['Panoramic Sunroof','Smart Keyless Entry','10-Way Power Driver Seat','Downhill Brake Control','LED Headlamps'],
    'Reserved', FALSE, TRUE
  ),
  (
    'Toyota Yaris ATIV 2023',
    'toyota-yaris-ativ-2023',
    'Toyota', 'Yaris ATIV', 2023, 5250000, 11200, '1500 cc',
    'Petrol', 'CVT', 'Sedan', 'Silver Metallic', 'Black & Ivory',
    'Used', 'Lahore',
    'Demonstration Listing: 2023 Toyota Yaris ATIV X 1.5L CVT compact sedan.',
    ARRAY['Vehicle Stability Control','Hill Start Assist','Push Button Start','Digital Climate Control','Alloy Rims'],
    'Available', FALSE, TRUE
  ),
  (
    'Honda City Aspire 2022',
    'honda-city-aspire-2022',
    'Honda', 'City Aspire', 2022, 5490000, 18900, '1500 cc',
    'Petrol', 'CVT', 'Sedan', 'Lunar Silver', 'Tan Leather',
    'Used', 'Karachi',
    'Demonstration Listing: 2022 Honda City 1.5L Aspire CVT (GN2 generation).',
    ARRAY['Leather Interior','Cruise Control','9-inch Infotainment','Rear AC Vents','Push Start'],
    'Available', TRUE, TRUE
  ),
  (
    'Toyota Fortuner 2021',
    'toyota-fortuner-2021',
    'Toyota', 'Fortuner', 2021, 15800000, 34000, '2800 cc',
    'Diesel', 'Automatic', 'SUV', 'Super White', 'Chamois Brown Leather',
    'Used', 'Islamabad',
    'Demonstration Listing: 2021 Toyota Fortuner Sigma 4 (AN160 facelift) 2.8L Turbo Diesel 4x4.',
    ARRAY['4x4 Drive Mode Selector','7-Seater Configuration','Power Back Door','Downhill Assist Control','Bi-Beam LED Headlights'],
    'Available', TRUE, TRUE
  ),
  (
    'MG HS 2022',
    'mg-hs-2022',
    'MG', 'HS', 2022, 7650000, 19400, '1500 cc',
    'Petrol', 'DCT', 'Crossover', 'York White', 'Bader Red Leather',
    'Used', 'Lahore',
    'Demonstration Listing: 2022 MG HS 1.5T Exclusive with 7-speed DCT and MG Pilot ADAS suite.',
    ARRAY['MG Pilot ADAS','360-Degree Camera','Panoramic Skyroof','Ambient Lighting','Blind Spot Detection'],
    'Available', FALSE, TRUE
  ),
  (
    'Suzuki Swift GLX 2023',
    'suzuki-swift-glx-2023',
    'Suzuki', 'Swift GLX', 2023, 4450000, 8200, '1200 cc',
    'Petrol', 'CVT', 'Hatchback', 'Pure White', 'Black Sport',
    'Used', 'Lahore',
    'Demonstration Listing: 2023 Suzuki Swift GLX CVT with 6 airbags and LED projector headlamps.',
    ARRAY['6 Airbags','LED Projector Headlamps','Cruise Control','Push Start & Keyless Entry','9-inch Smart Display'],
    'Available', FALSE, TRUE
  ),
  (
    'Toyota Prado 2020',
    'toyota-prado-2020',
    'Toyota', 'Land Cruiser Prado', 2020, 26500000, 42000, '2700 cc',
    'Petrol', 'Automatic', 'SUV', 'Pearl White', 'Neutral Beige Leather',
    'Used', 'Islamabad',
    'Demonstration Listing: 2020 Toyota Land Cruiser Prado TX-L.',
    ARRAY['Full-Time 4WD','7-Seater Luxury Cabin','Center Console Cool Box','Sunroof','Multi-Terrain Monitor'],
    'Available', TRUE, TRUE
  ),
  (
    'Honda BR-V 2022',
    'honda-brv-2022',
    'Honda', 'BR-V', 2022, 5350000, 26700, '1500 cc',
    'Petrol', 'CVT', 'MPV', 'Taffeta White', 'Black Fabric & Leatherette',
    'Used', 'Rawalpindi',
    'Demonstration Listing: 2022 Honda BR-V i-VTEC S 7-Seater Family Crossover/MPV.',
    ARRAY['7-Seater Versatility','Rear Ceiling AC Vents','201mm Ground Clearance','Smart Entry & Push Start'],
    'Available', FALSE, TRUE
  ),
  (
    'BMW 3 Series 330i 2021',
    'bmw-3-series-330i-2021',
    'BMW', '3 Series (G20)', 2021, 16500000, 18500, '2000 cc',
    'Petrol', 'Automatic', 'Sedan', 'Mineral Grey', 'Cognac Vernasca Leather',
    'Used', 'Islamabad',
    'Demonstration Listing: 2021 BMW 3 Series 330i M Sport (G20 generation).',
    ARRAY['BMW Live Cockpit','8-Speed Steptronic','M Sport Suspension','Sunroof','Ambient Lighting'],
    'Available', TRUE, TRUE
  ),
  (
    'BMW 5 Series 520d Touring 2021',
    'bmw-5-series-520d-touring-2021',
    'BMW', '5 Series (G30)', 2021, 21500000, 22100, '2000 cc',
    'Diesel', 'Automatic', 'Sedan', 'Alpine White', 'Black Dakota Leather',
    'Used', 'Lahore',
    'Demonstration Listing: 2021 BMW 5 Series (G30) executive touring.',
    ARRAY['Adaptive LED Headlights','Gesture Control','Dual-Zone Climate','Power Tailgate','Harman Kardon Audio'],
    'Available', FALSE, TRUE
  ),
  (
    'Mercedes-Benz C180 2020',
    'mercedes-benz-c180-2020',
    'Mercedes-Benz', 'C-Class (W205)', 2020, 15900000, 24000, '1500 cc',
    'Petrol', 'Automatic', 'Sedan', 'Obsidian Black', 'Silk Beige Artico',
    'Used', 'Karachi',
    'Demonstration Listing: 2020 Mercedes-Benz C180 AMG Line / Laureus Edition (W205).',
    ARRAY['9G-TRONIC Transmission','Panoramic Sunroof','LED High Performance Lamps','Active Brake Assist'],
    'Available', TRUE, TRUE
  ),
  (
    'Audi A4 35 TFSI 2021',
    'audi-a4-35-tfsi-2021',
    'Audi', 'A4 (B9)', 2021, 14200000, 19800, '1400 cc',
    'Petrol', 'DCT', 'Sedan', 'Glacier White', 'Rock Grey Leather',
    'Used', 'Islamabad',
    'Demonstration Listing: 2021 Audi A4 (B9 facelift) with 7-speed S tronic.',
    ARRAY['Audi Virtual Cockpit','7-Speed S tronic','Matrix LED Headlamps','3-Zone Climate Control'],
    'Available', TRUE, TRUE
  ),
  (
    'Audi Q7 Quattro 2020',
    'audi-q7-quattro-2020',
    'Audi', 'Q7', 2020, 28500000, 31500, '3000 cc',
    'Petrol', 'Automatic', 'SUV', 'Mythos Black', 'Valcona Brown Leather',
    'Used', 'Lahore',
    'Demonstration Listing: 2020 Audi Q7 55 TFSI Quattro 7-seater luxury SUV.',
    ARRAY['Quattro All-Wheel Drive','Adaptive Air Suspension','7-Seater Luxury','Panoramic Glass Roof'],
    'Available', FALSE, TRUE
  ),
  (
    'Nissan X-Trail Hybrid 2021',
    'nissan-xtrail-hybrid-2021',
    'Nissan', 'X-Trail', 2021, 9200000, 28400, '2000 cc',
    'Hybrid', 'CVT', 'SUV', 'Diamond Black', 'Charcoal Leatherette',
    'Used', 'Lahore',
    'Demonstration Listing: 2021 Nissan X-Trail 2.0 Hybrid 4WD SUV.',
    ARRAY['Hybrid Powertrain','Intelligent 4x4','360 Around View Monitor','Power Tailgate'],
    'Available', FALSE, TRUE
  ),
  (
    'Nissan Note e-POWER 2020',
    'nissan-note-epower-2020',
    'Nissan', 'Note e-POWER', 2020, 4650000, 33200, '1200 cc',
    'Hybrid', 'Automatic', 'Hatchback', 'Pearl White', 'Black & Silver',
    'Used', 'Karachi',
    'Demonstration Listing: 2020 Nissan Note e-POWER Medalist (HE12).',
    ARRAY['e-POWER Electric Drive','360-Degree Camera','Lane Departure Warning','Auto Climate Control'],
    'Available', FALSE, TRUE
  ),
  (
    'Porsche 911 Carrera GTS 2022',
    'porsche-911-carrera-gts-2022',
    'Porsche', '911 Carrera GTS (992)', 2022, 78500000, 5400, '3000 cc',
    'Petrol', 'DCT', 'Coupe', 'GT Silver Metallic', 'Race-Tex Black',
    'Used', 'Lahore',
    'Demonstration Listing: 2022 Porsche 911 Carrera GTS (992 generation).',
    ARRAY['8-Speed PDK Dual-Clutch','Sport Chrono Package','PASM Sport Suspension','Center-Lock Alloy Wheels'],
    'Available', TRUE, TRUE
  ),
  (
    'Lexus LX 600 F Sport 2023',
    'lexus-lx-600-f-sport-2023',
    'Lexus', 'LX 600 F Sport', 2023, 74000000, 6100, '3500 cc',
    'Petrol', 'Automatic', 'SUV', 'White Nova', 'Circuit Red Semi-Aniline Leather',
    'Used', 'Islamabad',
    'Demonstration Listing: 2023 Lexus LX 600 F Sport (VJA310).',
    ARRAY['Full-Time 4WD','Mark Levinson 25-Speaker Audio','Active Height Control','Multi-Terrain Select'],
    'Available', TRUE, TRUE
  ),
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

-- Insert direct Wikimedia Commons CDN image URLs for each seeded car
INSERT INTO public.car_images (car_id, image_url, display_order)
SELECT c.id, v.url, v.ord
FROM public.cars c
JOIN (VALUES
  ('toyota-corolla-altis-grande-2022', '/cars/toyota-corolla-altis-grande.jpg', 0),
  ('honda-civic-oriel-2021', '/cars/honda-civic-oriel.jpg', 0),
  ('suzuki-alto-vxl-2023', '/cars/suzuki-alto-vxl.png', 0),
  ('kia-sportage-awd-2022', '/cars/kia-sportage-awd.png', 0),
  ('hyundai-tucson-2021', '/cars/hyundai-tucson.jpg', 0),
  ('toyota-yaris-ativ-2023', '/cars/toyota-yaris-ativ.png', 0),
  ('honda-city-aspire-2022', '/cars/honda-city-aspire.jpg', 0),
  ('toyota-fortuner-2021', '/cars/toyota-fortuner.png', 0),
  ('mg-hs-2022', '/cars/mg-hs.jpg', 0),
  ('suzuki-swift-glx-2023', '/cars/suzuki-swift-glx.png', 0),
  ('toyota-prado-2020', '/cars/toyota-prado.jpg', 0),
  ('honda-brv-2022', '/cars/honda-brv.png', 0),
  ('bmw-3-series-330i-2021', '/cars/bmw-3-series.jpg', 0),
  ('bmw-5-series-520d-touring-2021', '/cars/bmw-5-series-touring.jpg', 0),
  ('mercedes-benz-c180-2020', '/cars/mercedes-benz-c180.jpg', 0),
  ('audi-a4-35-tfsi-2021', '/cars/audi-a4.jpg', 0),
  ('audi-q7-quattro-2020', '/cars/audi-q7.jpg', 0),
  ('nissan-xtrail-hybrid-2021', '/cars/nissan-xtrail.jpg', 0),
  ('nissan-note-epower-2020', '/cars/nissan-note-epower.jpg', 0),
  ('porsche-911-carrera-gts-2022', 'https://upload.wikimedia.org/wikipedia/commons/2/20/Porsche_911_%28992%29_Carrera_GTS.jpg', 0),
  ('lexus-lx-600-f-sport-2023', 'https://upload.wikimedia.org/wikipedia/commons/8/83/Lexus_LX_600_VJA310_F_Sport_White_Nova_01.jpg', 0),
  ('toyota-mark-x-250g-2007', '/cars/toyota-mark-x-250g.jpg', 0),
  ('toyota-mark-x-300g-2008', '/cars/toyota-mark-x-300g.jpg', 0)
) AS v(slug, url, ord) ON c.slug = v.slug;
