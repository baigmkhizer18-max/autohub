import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEMO_CARS } from '../data/demoCars';
import { EXCLUDED_BRANDS } from '../config/constants';
import { slugify } from '../utils/formatters';

const LOCAL_CARS_KEY = 'autohub_cars_v5';

function isExcludedBrand(brand) {
  return EXCLUDED_BRANDS.has(String(brand || '').trim().toLowerCase());
}

function getCarIdentityKey(car) {
  const brand = String(car.brand || '').trim().toLowerCase();
  const model = String(car.model || '').trim().toLowerCase();
  const year = String(car.year || '').trim();
  const id = String(car.id || '').trim();
  return id || `${brand}::${model}::${year}`;
}

function dedupeCars(cars) {
  const seen = new Set();
  return cars.filter((car) => {
    if (!car || isExcludedBrand(car.brand)) return false;
    const key = getCarIdentityKey(car);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function loadLocalCars() {
  try {
    const raw = localStorage.getItem(LOCAL_CARS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return dedupeCars(parsed);
      }
    }
  } catch {
    // ignore storage errors
  }
  const seeded = dedupeCars([...DEMO_CARS]);
  try {
    localStorage.setItem(LOCAL_CARS_KEY, JSON.stringify(seeded));
  } catch {
    // ignore storage errors
  }
  return seeded;
}

function saveLocalCars(cars) {
  try {
    localStorage.setItem(LOCAL_CARS_KEY, JSON.stringify(dedupeCars(cars)));
  } catch {
    // ignore storage errors
  }
}

function normalizeSupabaseCar(car) {
  const sortedImages = [...(car.car_images || [])]
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
    .map((img) => img.image_url);

  const sortedPrices = [...(car.price_history || [])].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  );
  const latestDrop =
    sortedPrices[0] && Number(sortedPrices[0].new_price) < Number(sortedPrices[0].old_price)
      ? Number(sortedPrices[0].old_price)
      : null;

  return {
    ...car,
    images: sortedImages,
    previous_price: latestDrop,
    price_history: sortedPrices,
  };
}

function applyFilters(cars, filters = {}) {
  let list = dedupeCars([...cars]);

  if (filters.includeSold !== true && !filters.status) {
    list = list.filter((c) => c.status !== 'Sold' && c.status !== 'Pending' && c.status !== 'Rejected');
  }
  if (filters.includeAll === true) {
    list = dedupeCars([...cars]);
  }
  if (filters.search) {
    const q = filters.search.toLowerCase().trim();
    list = list.filter(
      (c) =>
        String(c.title || '').toLowerCase().includes(q) ||
        String(c.brand || '').toLowerCase().includes(q) ||
        String(c.model || '').toLowerCase().includes(q) ||
        String(c.registration_city || '').toLowerCase().includes(q) ||
        String(c.year || '').includes(q)
    );
  }
  if (filters.brand && filters.brand !== 'All') list = list.filter((c) => c.brand === filters.brand);
  if (filters.model && filters.model !== 'All') {
    const m = filters.model.toLowerCase();
    list = list.filter((c) => String(c.model || '').toLowerCase().includes(m));
  }
  if (filters.category && filters.category !== 'All') {
    list = list.filter((c) => String(c.category || '').toLowerCase() === String(filters.category).toLowerCase());
  }
  if (filters.minPrice) list = list.filter((c) => Number(c.price) >= Number(filters.minPrice));
  if (filters.maxPrice) list = list.filter((c) => Number(c.price) <= Number(filters.maxPrice));
  if (filters.year && filters.year !== 'All') list = list.filter((c) => Number(c.year) === Number(filters.year));
  if (filters.maxMileage) list = list.filter((c) => Number(c.mileage) <= Number(filters.maxMileage));
  if (filters.transmission && filters.transmission !== 'All') {
    list = list.filter((c) => c.transmission === filters.transmission);
  }
  if (filters.fuelType && filters.fuelType !== 'All') {
    list = list.filter((c) => c.fuel_type === filters.fuelType);
  }
  if (filters.city && filters.city !== 'All') {
    list = list.filter((c) => c.registration_city === filters.city);
  }
  if (filters.bodyType && filters.bodyType !== 'All') {
    list = list.filter((c) => c.body_type === filters.bodyType);
  }
  if (filters.condition && filters.condition !== 'All') {
    list = list.filter((c) => c.condition === filters.condition);
  }
  if (filters.status && filters.status !== 'All') {
    list = list.filter((c) => c.status === filters.status);
  }
  if (filters.sellerId) {
    list = list.filter((c) => c.seller_id === filters.sellerId);
  }
  if (filters.featuredOnly) list = list.filter((c) => c.is_featured);

  switch (filters.sort) {
    case 'price_asc':
    case 'price-asc':
      list.sort((a, b) => Number(a.price) - Number(b.price));
      break;
    case 'price_desc':
    case 'price-desc':
      list.sort((a, b) => Number(b.price) - Number(a.price));
      break;
    case 'oldest':
      list.sort((a, b) => Number(a.year) - Number(b.year));
      break;
    case 'mileage_asc':
      list.sort((a, b) => Number(a.mileage) - Number(b.mileage));
      break;
    default:
      list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  }

  return list;
}

export async function fetchCars(filters = {}) {
  if (!isSupabaseConfigured) {
    const list = applyFilters(loadLocalCars(), filters);
    return { data: list, total: list.length, isDemoFallback: true };
  }

  try {
    let query = supabase
      .from('cars')
      .select('*, car_images(id, image_url, display_order), price_history(old_price, new_price, created_at)');

    if (!filters.includeAll && filters.includeSold !== true && !filters.status) {
      query = query.neq('status', 'Sold');
    }
    if (filters.brand && filters.brand !== 'All') query = query.eq('brand', filters.brand);
    if (filters.status && filters.status !== 'All') query = query.eq('status', filters.status);
    if (filters.featuredOnly) query = query.eq('is_featured', true);

    const { data, error } = await query;
    if (error) throw error;

    const normalized = applyFilters((data || []).map(normalizeSupabaseCar), filters);
    return {
      data: normalized,
      total: normalized.length,
      isDemoFallback: false,
    };
  } catch {
    const list = applyFilters(loadLocalCars(), filters);
    return { data: list, total: list.length, isDemoFallback: true };
  }
}

export async function fetchCarBySlugOrId(identifier) {
  if (!isSupabaseConfigured) {
    const all = loadLocalCars();
    return all.find((c) => c.slug === identifier || c.id === identifier) || null;
  }

  try {
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(identifier);

    const { data, error } = await supabase
      .from('cars')
      .select('*, car_images(id, image_url, display_order), price_history(old_price, new_price, created_at)')
      .eq(isUuid ? 'id' : 'slug', identifier)
      .maybeSingle();

    if (error) throw error;
    if (!data || isExcludedBrand(data.brand)) return null;
    return normalizeSupabaseCar(data);
  } catch {
    const all = loadLocalCars();
    return all.find((c) => c.slug === identifier || c.id === identifier) || null;
  }
}

export async function recordCarView(carId, userId = null) {
  if (!isSupabaseConfigured || !carId) return;
  let sessionId = localStorage.getItem('dealership_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    localStorage.setItem('dealership_session_id', sessionId);
  }
  await supabase.from('car_views').insert({
    car_id: carId,
    user_id: userId || null,
    session_id: sessionId,
  });
}

export async function uploadCarImage(file) {
  if (!isSupabaseConfigured) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });
  }
  const ext = file.name.split('.').pop();
  const path = `vehicles/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const { error } = await supabase.storage.from('car-images').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;
  const { data } = supabase.storage.from('car-images').getPublicUrl(path);
  return data.publicUrl;
}

export async function createCar(payload, imageUrls = []) {
  if (isExcludedBrand(payload.brand)) {
    throw new Error(`Brand "${payload.brand}" is not permitted in Auto Hub inventory.`);
  }

  const slug =
    payload.slug ||
    `${slugify(payload.title || `${payload.brand}-${payload.model}-${payload.year}`)}-${Date.now().toString().slice(-4)}`;

  if (!isSupabaseConfigured) {
    const current = loadLocalCars();
    const newCar = {
      id: `car-local-${Date.now()}`,
      ...payload,
      title: payload.title || `${payload.brand} ${payload.model} ${payload.year}`,
      slug,
      price: Number(payload.price) || 0,
      year: Number(payload.year) || new Date().getFullYear(),
      mileage: Number(payload.mileage) || 0,
      images: imageUrls.length > 0 ? imageUrls : ['/cars/toyota-corolla-altis-grande.jpg'],
      features: Array.isArray(payload.features)
        ? payload.features
        : String(payload.features || '')
            .split(',')
            .map((f) => f.trim())
            .filter(Boolean),
      status: payload.status || 'Available',
      is_featured: Boolean(payload.is_featured),
      is_new_arrival: true,
      created_at: new Date().toISOString(),
    };
    saveLocalCars([newCar, ...current]);
    return newCar;
  }

  const { data: car, error } = await supabase
    .from('cars')
    .insert({ ...payload, slug, is_demo: Boolean(payload.is_demo) })
    .select()
    .single();

  if (error) throw error;

  if (imageUrls.length > 0) {
    const rows = imageUrls.map((url, idx) => ({
      car_id: car.id,
      image_url: url,
      display_order: idx,
    }));
    const { error: imgError } = await supabase.from('car_images').insert(rows);
    if (imgError) throw imgError;
  }

  return car;
}

export async function updateCar(carId, payload, imageUrls = null) {
  if (!isSupabaseConfigured) {
    const current = loadLocalCars();
    let updated = null;
    const next = current.map((c) => {
      if (c.id !== carId) return c;
      updated = {
        ...c,
        ...payload,
        ...(payload.price !== undefined ? { price: Number(payload.price) } : {}),
        ...(payload.year !== undefined ? { year: Number(payload.year) } : {}),
        ...(payload.mileage !== undefined ? { mileage: Number(payload.mileage) } : {}),
        ...(Array.isArray(imageUrls) && imageUrls.length > 0 ? { images: imageUrls } : {}),
      };
      return updated;
    });
    saveLocalCars(next);
    return updated;
  }

  const { data: car, error } = await supabase
    .from('cars')
    .update(payload)
    .eq('id', carId)
    .select()
    .single();

  if (error) throw error;

  if (Array.isArray(imageUrls)) {
    await supabase.from('car_images').delete().eq('id', carId);
    if (imageUrls.length > 0) {
      const rows = imageUrls.map((url, idx) => ({
        car_id: carId,
        image_url: url,
        display_order: idx,
      }));
      const { error: imgError } = await supabase.from('car_images').insert(rows);
      if (imgError) throw imgError;
    }
  }

  return car;
}

export async function deleteCar(carId) {
  if (!isSupabaseConfigured) {
    const current = loadLocalCars();
    saveLocalCars(current.filter((c) => c.id !== carId));
    return;
  }
  const { error } = await supabase.from('cars').delete().eq('id', carId);
  if (error) throw error;
}
