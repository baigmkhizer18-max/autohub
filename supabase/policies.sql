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
