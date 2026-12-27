import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEMO_INQUIRIES, DEMO_REVIEWS, DEMO_SUBMISSIONS } from '../data/demoCars';

const INQUIRIES_KEY = 'autohub_inquiries_v2';
const SUBMISSIONS_KEY = 'autohub_submissions_v2';
const REVIEWS_KEY = 'autohub_reviews_v2';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  try {
    localStorage.setItem(key, JSON.stringify(fallback));
  } catch {
    // ignore
  }
  return [...fallback];
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export async function submitInquiry(payload) {
  const normalized = {
    car_id: payload.car_id || null,
    car_title: payload.car_title || 'General Inquiry',
    customer_name: String(payload.customer_name || '').trim(),
    email: String(payload.email || payload.customer_email || '').trim(),
    phone: String(payload.phone || payload.customer_phone || '').trim(),
    inquiry_type: payload.inquiry_type || 'General',
    message: String(payload.message || '').trim(),
    status: 'Pending',
  };

  if (!isSupabaseConfigured) {
    const existing = readJson(INQUIRIES_KEY, DEMO_INQUIRIES);
    const created = {
      ...normalized,
      id: `inq-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    writeJson(INQUIRIES_KEY, [created, ...existing]);
    return { ok: true, demo: true, data: created };
  }

  const { error } = await supabase.from('inquiries').insert({
    car_id: normalized.car_id,
    customer_name: normalized.customer_name,
    email: normalized.email,
    phone: normalized.phone,
    inquiry_type: normalized.inquiry_type,
    message: normalized.message,
    status: 'Pending',
  });
  if (error) throw error;
  return { ok: true, demo: false };
}

export async function fetchInquiries() {
  if (!isSupabaseConfigured) {
    return readJson(INQUIRIES_KEY, DEMO_INQUIRIES);
  }
  try {
    const { data, error } = await supabase
      .from('inquiries')
      .select('*, cars(title)')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []).map((row) => ({
      ...row,
      car_title: row.cars?.title || row.inquiry_type || 'General',
    }));
  } catch {
    return readJson(INQUIRIES_KEY, DEMO_INQUIRIES);
  }
}

export async function updateInquiryStatus(id, status) {
  if (!isSupabaseConfigured) {
    const list = readJson(INQUIRIES_KEY, DEMO_INQUIRIES);
    const next = list.map((item) => (item.id === id ? { ...item, status } : item));
    writeJson(INQUIRIES_KEY, next);
    return next;
  }
  const { error } = await supabase.from('inquiries').update({ status }).eq('id', id);
  if (error) throw error;
  return fetchInquiries();
}

export async function deleteInquiry(id) {
  if (!isSupabaseConfigured) {
    const list = readJson(INQUIRIES_KEY, DEMO_INQUIRIES);
    const next = list.filter((item) => item.id !== id);
    writeJson(INQUIRIES_KEY, next);
    return next;
  }
  const { error } = await supabase.from('inquiries').delete().eq('id', id);
  if (error) throw error;
  return fetchInquiries();
}

export async function fetchUserInquiries(email) {
  const all = await fetchInquiries();
  if (!email) return [];
  const lower = email.toLowerCase();
  return all.filter((item) => String(item.email || '').toLowerCase() === lower);
}

export async function submitTestDriveBooking(payload) {
  if (!isSupabaseConfigured) {
    const key = 'demo_test_drive_bookings';
    const existing = readJson(key, []);
    const created = {
      ...payload,
      id: `demo-td-${Date.now()}`,
      status: 'Pending',
      created_at: new Date().toISOString(),
    };
    writeJson(key, [created, ...existing]);
    return { data: created, demo: true };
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
    return readJson('demo_test_drive_bookings', []);
  }
  const { data, error } = await supabase
    .from('test_drive_bookings')
    .select('*, cars(id, title, slug, brand, model, year)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

function filesToDataUrls(files) {
  return Promise.all(
    files.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.onerror = () => resolve('/cars/toyota-corolla-altis-grande.jpg');
          reader.readAsDataURL(file);
        })
    )
  );
}

export async function uploadSellerImages(files) {
  if (!isSupabaseConfigured) {
    return filesToDataUrls(files);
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
    const existing = readJson(SUBMISSIONS_KEY, DEMO_SUBMISSIONS);
    const created = {
      id: `sub-${Date.now()}`,
      ...payload,
      year: Number(payload.year),
      expected_price: Number(payload.expected_price),
      mileage: Number(payload.mileage),
      images: imageUrls.length > 0 ? imageUrls : ['/cars/toyota-corolla-altis-grande.jpg'],
      status: 'Pending',
      created_at: new Date().toISOString(),
    };
    writeJson(SUBMISSIONS_KEY, [created, ...existing]);
    return { ok: true, demo: true, data: created };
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

export async function fetchSubmissions() {
  if (!isSupabaseConfigured) {
    return readJson(SUBMISSIONS_KEY, DEMO_SUBMISSIONS);
  }
  try {
    const { data, error } = await supabase
      .from('seller_submissions')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  } catch {
    return readJson(SUBMISSIONS_KEY, DEMO_SUBMISSIONS);
  }
}

export async function updateSubmissionStatus(id, status) {
  if (!isSupabaseConfigured) {
    const list = readJson(SUBMISSIONS_KEY, DEMO_SUBMISSIONS);
    const next = list.map((item) => (item.id === id ? { ...item, status } : item));
    writeJson(SUBMISSIONS_KEY, next);
    return next;
  }
  const { error } = await supabase.from('seller_submissions').update({ status }).eq('id', id);
  if (error) throw error;
  return fetchSubmissions();
}

export async function deleteSubmission(id) {
  if (!isSupabaseConfigured) {
    const list = readJson(SUBMISSIONS_KEY, DEMO_SUBMISSIONS);
    const next = list.filter((item) => item.id !== id);
    writeJson(SUBMISSIONS_KEY, next);
    return next;
  }
  const { error } = await supabase.from('seller_submissions').delete().eq('id', id);
  if (error) throw error;
  return fetchSubmissions();
}

export async function fetchApprovedReviews() {
  if (!isSupabaseConfigured) {
    return readJson(REVIEWS_KEY, DEMO_REVIEWS);
  }
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .eq('status', 'Approved')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data && data.length > 0 ? data : DEMO_REVIEWS;
  } catch {
    return DEMO_REVIEWS;
  }
}

export async function submitReview(payload) {
  if (!isSupabaseConfigured) {
    const list = readJson(REVIEWS_KEY, DEMO_REVIEWS);
    const created = {
      id: `rev-${Date.now()}`,
      customer_name: payload.customer_name,
      city: payload.city || 'Pakistan',
      rating: Number(payload.rating) || 5,
      review_title: payload.review_title,
      review_text: payload.review_text,
      created_at: new Date().toISOString(),
    };
    writeJson(REVIEWS_KEY, [created, ...list]);
    return created;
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
