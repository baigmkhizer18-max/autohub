import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEMO_REVIEWS } from '../data/demoCars';

export async function submitInquiry(payload) {
  if (!isSupabaseConfigured) {
    return { ok: true, demo: true };
  }
  const { error } = await supabase.from('inquiries').insert({
    car_id: payload.car_id || null,
    customer_name: payload.customer_name,
    email: payload.email,
    phone: payload.phone,
    inquiry_type: payload.inquiry_type || 'General',
    message: payload.message || '',
    status: 'Pending',
  });
  if (error) throw error;
  return { ok: true, demo: false };
}

export async function submitTestDriveBooking(payload) {
  if (!isSupabaseConfigured) {
    const key = 'demo_test_drive_bookings';
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const duplicate = existing.find(
      (b) =>
        b.car_id === payload.car_id &&
        b.preferred_date === payload.preferred_date &&
        b.phone === payload.phone
    );
    if (duplicate) {
      throw new Error('You already have a test drive booking for this vehicle on the selected date.');
    }
    const created = {
      ...payload,
      id: `demo-td-${Date.now()}`,
      status: 'Pending',
      created_at: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify([created, ...existing]));
    return { data: created, demo: true };
  }

  const { data: dup } = await supabase
    .from('test_drive_bookings')
    .select('id')
    .eq('car_id', payload.car_id)
    .eq('preferred_date', payload.preferred_date)
    .eq('phone', payload.phone)
    .neq('status', 'Cancelled')
    .maybeSingle();

  if (dup) {
    throw new Error('A test drive booking already exists for this vehicle, phone, and date.');
  }

  const { data, error } = await supabase
    .from('test_drive_bookings')
    .insert({
      car_id: payload.car_id,
      user_id: payload.user_id || null,
      customer_name: payload.customer_name,
      phone: payload.phone,
      email: payload.email || '',
      city: payload.city || '',
      preferred_date: payload.preferred_date,
      preferred_time: payload.preferred_time,
      message: payload.message || '',
      status: 'Pending',
    })
    .select()
    .single();

  if (error) throw error;
  return { data, demo: false };
}

export async function fetchUserBookings(userId) {
  if (!isSupabaseConfigured || !userId) {
    return JSON.parse(localStorage.getItem('demo_test_drive_bookings') || '[]');
  }
  const { data, error } = await supabase
    .from('test_drive_bookings')
    .select('*, cars(id, title, slug, brand, model, year)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function uploadSellerImages(files) {
  if (!isSupabaseConfigured) {
    return files.map((f) => URL.createObjectURL(f));
  }
  const urls = [];
  for (const file of files) {
    const ext = file.name.split('.').pop();
    const path = `submissions/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage
      .from('seller-submissions')
      .upload(path, file, { cacheControl: '3600', upsert: false });
    if (error) throw error;
    const { data } = supabase.storage.from('seller-submissions').getPublicUrl(path);
    urls.push(data.publicUrl);
  }
  return urls;
}

export async function submitSellerCar(payload, files = []) {
  const imageUrls = files.length > 0 ? await uploadSellerImages(files) : [];

  if (!isSupabaseConfigured) {
    return { ok: true, demo: true, images: imageUrls };
  }

  const { error } = await supabase.from('seller_submissions').insert({
    seller_name: payload.seller_name,
    phone: payload.phone,
    email: payload.email,
    brand: payload.brand,
    model: payload.model,
    year: Number(payload.year),
    expected_price: Number(payload.expected_price),
    mileage: Number(payload.mileage),
    fuel_type: payload.fuel_type,
    transmission: payload.transmission,
    city: payload.city,
    registration_details: payload.registration_details || '',
    description: payload.description || '',
    images: imageUrls,
    status: 'Pending',
  });

  if (error) throw error;
  return { ok: true, demo: false };
}

export async function fetchApprovedReviews() {
  if (!isSupabaseConfigured) {
    return DEMO_REVIEWS;
  }
  const { data, error } = await supabase
    .from('reviews')
    .select('*')
    .eq('status', 'Approved')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data && data.length > 0 ? data : DEMO_REVIEWS;
}

export async function submitReview(payload) {
  if (!isSupabaseConfigured) {
    throw new Error('Sign in with a connected Supabase project to submit a verified review.');
  }
  const { error } = await supabase.from('reviews').insert({
    user_id: payload.user_id,
    car_id: payload.car_id || null,
    customer_name: payload.customer_name,
    rating: Number(payload.rating),
    review_title: payload.review_title,
    review_text: payload.review_text,
    status: 'Pending',
  });
  if (error) throw error;
}
