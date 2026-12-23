-- =============================================================================
-- Automotive Dealership & Marketplace â€” Complete PostgreSQL / Supabase Schema
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Profiles (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  phone TEXT DEFAULT '',
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- 2. Cars Inventory
CREATE TABLE IF NOT EXISTS public.cars (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL CHECK (year >= 1980 AND year <= 2030),
  price NUMERIC(14, 2) NOT NULL CHECK (price >= 0),
  mileage INTEGER NOT NULL DEFAULT 0 CHECK (mileage >= 0),
  engine_capacity TEXT NOT NULL DEFAULT '',
  fuel_type TEXT NOT NULL DEFAULT 'Petrol' CHECK (fuel_type IN ('Petrol', 'Diesel', 'Hybrid', 'Electric', 'CNG')),
  transmission TEXT NOT NULL DEFAULT 'Automatic' CHECK (transmission IN ('Automatic', 'Manual', 'CVT', 'DCT')),
  body_type TEXT NOT NULL DEFAULT 'Sedan' CHECK (body_type IN ('Sedan', 'SUV', 'Hatchback', 'Crossover', 'MPV', 'Pickup', 'Coupe')),
  exterior_color TEXT NOT NULL DEFAULT '',
  interior_color TEXT NOT NULL DEFAULT '',
  condition TEXT NOT NULL DEFAULT 'Used' CHECK (condition IN ('New', 'Used')),
  registration_city TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  features TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Reserved', 'Sold')),
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_demo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cars_brand ON public.cars(brand);
CREATE INDEX IF NOT EXISTS idx_cars_status ON public.cars(status);
CREATE INDEX IF NOT EXISTS idx_cars_year ON public.cars(year);
CREATE INDEX IF NOT EXISTS idx_cars_price ON public.cars(price);
CREATE INDEX IF NOT EXISTS idx_cars_body_type ON public.cars(body_type);
CREATE INDEX IF NOT EXISTS idx_cars_is_featured ON public.cars(is_featured);
CREATE INDEX IF NOT EXISTS idx_cars_created_at ON public.cars(created_at DESC);

-- 3. Car Images
CREATE TABLE IF NOT EXISTS public.car_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_car_images_car_id ON public.car_images(car_id, display_order);

-- 4. Inquiries
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID REFERENCES public.cars(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  inquiry_type TEXT NOT NULL DEFAULT 'General' CHECK (inquiry_type IN ('General', 'Callback', 'Price Quote', 'Trade-In', 'Financing')),
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Contacted', 'Resolved', 'Closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.inquiries(status);
CREATE INDEX IF NOT EXISTS idx_inquiries_car_id ON public.inquiries(car_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON public.inquiries(created_at DESC);

-- 5. Wishlist
CREATE TABLE IF NOT EXISTS public.wishlist (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, car_id)
);

CREATE INDEX IF NOT EXISTS idx_wishlist_user_id ON public.wishlist(user_id);
CREATE INDEX IF NOT EXISTS idx_wishlist_car_id ON public.wishlist(car_id);

-- 6. Customer Reviews
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  car_id UUID REFERENCES public.cars(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL DEFAULT 'Verified Customer',
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_title TEXT NOT NULL,
  review_text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reviews_status ON public.reviews(status);
CREATE INDEX IF NOT EXISTS idx_reviews_created_at ON public.reviews(created_at DESC);

-- 7. Test Drive Bookings
CREATE TABLE IF NOT EXISTS public.test_drive_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  city TEXT NOT NULL DEFAULT '',
  preferred_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  message TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Completed', 'Cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON public.test_drive_bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_car_id ON public.test_drive_bookings(car_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.test_drive_bookings(status);

-- 8. Seller Submissions (Sell Your Car)
CREATE TABLE IF NOT EXISTS public.seller_submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  year INTEGER NOT NULL CHECK (year >= 1980 AND year <= 2030),
  expected_price NUMERIC(14, 2) NOT NULL CHECK (expected_price >= 0),
  mileage INTEGER NOT NULL DEFAULT 0 CHECK (mileage >= 0),
  fuel_type TEXT NOT NULL DEFAULT 'Petrol',
  transmission TEXT NOT NULL DEFAULT 'Automatic',
  city TEXT NOT NULL,
  registration_details TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  images TEXT[] NOT NULL DEFAULT '{}',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_seller_submissions_status ON public.seller_submissions(status);
CREATE INDEX IF NOT EXISTS idx_seller_submissions_created_at ON public.seller_submissions(created_at DESC);

-- 9. Notifications (Price Drop Alerts & System Alerts)
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  car_id UUID REFERENCES public.cars(id) ON DELETE CASCADE,
  notification_type TEXT NOT NULL DEFAULT 'price_drop',
  message TEXT NOT NULL,
  old_price NUMERIC(14, 2),
  new_price NUMERIC(14, 2),
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id, is_read);

-- 10. Price History
CREATE TABLE IF NOT EXISTS public.price_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
  old_price NUMERIC(14, 2) NOT NULL,
  new_price NUMERIC(14, 2) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_price_history_car_id ON public.price_history(car_id, created_at DESC);

-- 11. Car Views (Analytics & Popularity)
CREATE TABLE IF NOT EXISTS public.car_views (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  car_id UUID NOT NULL REFERENCES public.cars(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  session_id TEXT NOT NULL DEFAULT '',
  viewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_car_views_car_id ON public.car_views(car_id, viewed_at DESC);

-- 12. Dealership Settings (Content Management)
CREATE TABLE IF NOT EXISTS public.dealership_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  dealership_name TEXT NOT NULL DEFAULT 'AUTO HUB',
  tagline TEXT NOT NULL DEFAULT 'Curated Automotive Excellence',
  phone TEXT NOT NULL DEFAULT '+92 300 0000000',
  whatsapp_number TEXT NOT NULL DEFAULT '923000000000',
  email TEXT NOT NULL DEFAULT 'sales@dealership-placeholder.com',
  address TEXT NOT NULL DEFAULT 'Showroom Address Placeholder, Main Boulevard',
  business_hours TEXT NOT NULL DEFAULT 'Mon - Sat: 10:00 AM - 8:00 PM',
  map_embed_url TEXT NOT NULL DEFAULT '',
  hero_title TEXT NOT NULL DEFAULT 'Find Your Perfect Drive.',
  hero_subtitle TEXT NOT NULL DEFAULT 'Explore inspected, transparent, and certified vehicles curated for discerning drivers.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO public.dealership_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- =============================================================================
-- TRIGGERS & FUNCTIONS
-- =============================================================================

-- Auto-update updated_at on cars
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_cars_updated_at ON public.cars;
CREATE TRIGGER trg_cars_updated_at
  BEFORE UPDATE ON public.cars
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Auto-create profile when user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email, phone, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    COALESCE(NEW.email, ''),
    COALESCE(NEW.raw_user_meta_data->>'phone', ''),
    'customer'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Track price drops and notify wishlist users without duplicates
CREATE OR REPLACE FUNCTION public.handle_car_price_drop()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.price IS DISTINCT FROM OLD.price THEN
    INSERT INTO public.price_history (car_id, old_price, new_price)
    VALUES (NEW.id, OLD.price, NEW.price);

    IF NEW.price < OLD.price THEN
      INSERT INTO public.notifications (user_id, car_id, notification_type, message, old_price, new_price)
      SELECT
        w.user_id,
        NEW.id,
        'price_drop',
        format('Price dropped on %s from PKR %s to PKR %s', NEW.title, OLD.price, NEW.price),
        OLD.price,
        NEW.price
      FROM public.wishlist w
      WHERE w.car_id = NEW.id
        AND NOT EXISTS (
          SELECT 1 FROM public.notifications n
          WHERE n.user_id = w.user_id
            AND n.car_id = NEW.id
            AND n.notification_type = 'price_drop'
            AND n.old_price = OLD.price
            AND n.new_price = NEW.price
        );
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_car_price_drop ON public.cars;
CREATE TRIGGER trg_car_price_drop
  AFTER UPDATE OF price ON public.cars
  FOR EACH ROW EXECUTE FUNCTION public.handle_car_price_drop();
-- =============================================================================
-- Row Level Security (RLS) & Storage Policies
-- =============================================================================

-- Helper function to check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.car_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.test_drive_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seller_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.car_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dealership_settings ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_admin());

CREATE POLICY "Users can update own non-role profile fields" ON public.profiles
  FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id
    AND role = (SELECT role FROM public.profiles WHERE id = auth.uid())
  );

CREATE POLICY "Admins can manage all profiles" ON public.profiles
  FOR ALL USING (public.is_admin());

-- CARS
CREATE POLICY "Public can view cars" ON public.cars
  FOR SELECT USING (TRUE);

CREATE POLICY "Admins can manage cars" ON public.cars
  FOR ALL USING (public.is_admin());

-- CAR IMAGES
CREATE POLICY "Public can view car images" ON public.car_images
  FOR SELECT USING (TRUE);

CREATE POLICY "Admins can manage car images" ON public.car_images
  FOR ALL USING (public.is_admin());

-- INQUIRIES
CREATE POLICY "Anyone can submit inquiries" ON public.inquiries
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Admins can view and manage inquiries" ON public.inquiries
  FOR ALL USING (public.is_admin());

-- WISHLIST
CREATE POLICY "Users can manage own wishlist" ON public.wishlist
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- REVIEWS
CREATE POLICY "Public can view approved reviews" ON public.reviews
  FOR SELECT USING (status = 'Approved' OR auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Authenticated users can create pending reviews" ON public.reviews
  FOR INSERT WITH CHECK (
    auth.uid() IS NOT NULL
    AND status = 'Pending'
    AND (user_id IS NULL OR user_id = auth.uid())
  );

CREATE POLICY "Admins can manage reviews" ON public.reviews
  FOR ALL USING (public.is_admin());

-- TEST DRIVE BOOKINGS
CREATE POLICY "Users can view own bookings" ON public.test_drive_bookings
  FOR SELECT USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Anyone can create pending booking" ON public.test_drive_bookings
  FOR INSERT WITH CHECK (status = 'Pending');

CREATE POLICY "Admins can manage bookings" ON public.test_drive_bookings
  FOR ALL USING (public.is_admin());

-- SELLER SUBMISSIONS
CREATE POLICY "Anyone can submit sell car request" ON public.seller_submissions
  FOR INSERT WITH CHECK (status = 'Pending');

CREATE POLICY "Admins can manage seller submissions" ON public.seller_submissions
  FOR ALL USING (public.is_admin());

-- NOTIFICATIONS
CREATE POLICY "Users can view and mark own notifications" ON public.notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON public.notifications
  FOR UPDATE USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage notifications" ON public.notifications
  FOR ALL USING (public.is_admin());

-- PRICE HISTORY
CREATE POLICY "Public can view price history" ON public.price_history
  FOR SELECT USING (TRUE);

CREATE POLICY "Admins can manage price history" ON public.price_history
  FOR ALL USING (public.is_admin());

-- CAR VIEWS
CREATE POLICY "Anyone can record car view" ON public.car_views
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Admins can view analytics car views" ON public.car_views
  FOR SELECT USING (public.is_admin());

-- DEALERSHIP SETTINGS
CREATE POLICY "Public can read dealership settings" ON public.dealership_settings
  FOR SELECT USING (TRUE);

CREATE POLICY "Admins can update dealership settings" ON public.dealership_settings
  FOR ALL USING (public.is_admin());

-- =============================================================================
-- STORAGE BUCKETS & POLICIES
-- =============================================================================
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('car-images', 'car-images', TRUE),
  ('seller-submissions', 'seller-submissions', TRUE)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read access for car-images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'car-images');

CREATE POLICY "Admins can upload/delete car-images"
  ON storage.objects FOR ALL
  USING (bucket_id = 'car-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'car-images' AND public.is_admin());

CREATE POLICY "Public read access for seller-submissions"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'seller-submissions');

CREATE POLICY "Anyone can upload seller-submissions photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'seller-submissions');

CREATE POLICY "Admins can delete seller-submissions photos"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'seller-submissions' AND public.is_admin());
