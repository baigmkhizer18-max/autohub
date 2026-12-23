import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DEMO_CARS } from '../data/demoCars';
import { slugify } from '../utils/formatters';

const EXCLUDED_BRANDS = new Set(['ferrari', 'lamborghini', 'range rover']);

function isExcludedBrand(brand) {
  return EXCLUDED_BRANDS.has(String(brand || '').trim().toLowerCase());
}

function getCarIdentityKey(car) {
  const brand = String(car.brand || '').trim().toLowerCase();
  const model = String(car.model || '').trim().toLowerCase();
  const year = String(car.year || '').trim();
  return `${brand}::${model}::${year}`;
}

function dedupeCars(cars) {
  const seen = new Set();
  return cars.filter((car) => {
    if (isExcludedBrand(car.brand)) return false;
    const key = getCarIdentityKey(car);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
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

export async function fetchCars(filters = {}) {
  if (!isSupabaseConfigured) {
    let list = dedupeCars([...DEMO_CARS]);

    if (filters.includeSold !== true) {
      list = list.filter((c) => c.status !== 'Sold');
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.brand.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          String(c.year || '').includes(q)
      );
    }
    if (filters.brand) list = list.filter((c) => c.brand === filters.brand);
    if (filters.model) {
      const m = filters.model.toLowerCase();
      list = list.filter((c) => c.model.toLowerCase().includes(m));
    }
    if (filters.minPrice) list = list.filter((c) => c.price >= Number(filters.minPrice));
    if (filters.maxPrice) list = list.filter((c) => c.price <= Number(filters.maxPrice));
    if (filters.year) list = list.filter((c) => c.year === Number(filters.year));
    if (filters.maxMileage) list = list.filter((c) => c.mileage <= Number(filters.maxMileage));
    if (filters.transmission) list = list.filter((c) => c.transmission === filters.transmission);
    if (filters.fuelType) list = list.filter((c) => c.fuel_type === filters.fuelType);
    if (filters.city) list = list.filter((c) => c.registration_city === filters.city);
    if (filters.bodyType) list = list.filter((c) => c.body_type === filters.bodyType);
    if (filters.condition) list = list.filter((c) => c.condition === filters.condition);
    if (filters.status) list = list.filter((c) => c.status === filters.status);
    if (filters.featuredOnly) list = list.filter((c) => c.is_featured);
    if (filters.engineRange) {
      list = list.filter((c) => {
        const cc = parseInt(String(c.engine_capacity || '0').replace(/\D/g, ''), 10) || 0;
        if (filters.engineRange === 'small') return cc <= 1200;
        if (filters.engineRange === 'mid') return cc > 1200 && cc <= 2000;
        if (filters.engineRange === 'large') return cc > 2000 && cc <= 3000;
        if (filters.engineRange === 'performance') return cc > 3000;
        return true;
      });
    }

    switch (filters.sort) {
      case 'price_asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'oldest':
        list.sort((a, b) => a.year - b.year);
        break;
      case 'mileage_asc':
        list.sort((a, b) => a.mileage - b.mileage);
        break;
      default:
        list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }

    return { data: list, total: list.length, isDemoFallback: true };
  }

  let query = supabase
    .from('cars')
    .select('*, car_images(id, image_url, display_order), price_history(old_price, new_price, created_at)', {
      count: 'exact',
    });

  if (filters.includeSold !== true && !filters.status) {
    query = query.neq('status', 'Sold');
  }
  if (filters.search) {
    query = query.or(
      `title.ilike.%${filters.search}%,brand.ilike.%${filters.search}%,model.ilike.%${filters.search}%`
    );
  }
  if (filters.brand) query = query.eq('brand', filters.brand);
  if (filters.model) query = query.ilike('model', `%${filters.model}%`);
  if (filters.minPrice) query = query.gte('price', Number(filters.minPrice));
  if (filters.maxPrice) query = query.lte('price', Number(filters.maxPrice));
  if (filters.year) query = query.eq('year', Number(filters.year));
  if (filters.maxMileage) query = query.lte('mileage', Number(filters.maxMileage));
  if (filters.transmission) query = query.eq('transmission', filters.transmission);
  if (filters.fuelType) query = query.eq('fuel_type', filters.fuelType);
  if (filters.city) query = query.eq('registration_city', filters.city);
  if (filters.bodyType) query = query.eq('body_type', filters.bodyType);
  if (filters.condition) query = query.eq('condition', filters.condition);
  if (filters.status) query = query.eq('status', filters.status);
  if (filters.featuredOnly) query = query.eq('is_featured', true);

  switch (filters.sort) {
    case 'price_asc':
      query = query.order('price', { ascending: true });
      break;
    case 'price_desc':
      query = query.order('price', { ascending: false });
      break;
    case 'oldest':
      query = query.order('year', { ascending: true });
      break;
    case 'mileage_asc':
      query = query.order('mileage', { ascending: true });
      break;
    default:
      query = query.order('created_at', { ascending: false });
  }

  const { data, error, count } = await query;
  if (error) throw error;

  const normalized = dedupeCars((data || []).map(normalizeSupabaseCar));

  return {
    data: normalized,
    total: normalized.length,
    isDemoFallback: false,
  };
}

export async function fetchCarBySlugOrId(identifier) {
  if (!isSupabaseConfigured) {
    const found = DEMO_CARS.find(
      (c) =>
        !isExcludedBrand(c.brand) &&
        (c.slug === identifier || c.id === identifier)
    );
    return found || null;
  }

  const isUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      identifier
    );

  const { data, error } = await supabase
    .from('cars')
    .select('*, car_images(id, image_url, display_order), price_history(old_price, new_price, created_at)')
    .eq(isUuid ? 'id' : 'slug', identifier)
    .maybeSingle();

  if (error) throw error;
  if (!data || isExcludedBrand(data.brand)) return null;
  return normalizeSupabaseCar(data);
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
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to upload images.');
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
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is required to save new vehicles.');
  }
  if (isExcludedBrand(payload.brand)) {
    throw new Error(`Brand "${payload.brand}" is no longer permitted in Auto Hub inventory.`);
  }

  const { data: existingMatches, error: dupError } = await supabase
    .from('cars')
    .select('id, title')
    .ilike('brand', String(payload.brand || '').trim())
    .ilike('model', String(payload.model || '').trim())
    .eq('year', Number(payload.year));

  if (dupError) throw dupError;
  if (existingMatches && existingMatches.length > 0) {
    throw new Error(
      `Duplicate listing prevented: "${existingMatches[0].title}" already exists in the inventory.`
    );
  }

  const slug =
    payload.slug ||
    `${slugify(payload.title || `${payload.brand}-${payload.model}-${payload.year}`)}-${Date.now().toString().slice(-4)}`;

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
    throw new Error('Supabase is required to update vehicles.');
  }
  const { data: car, error } = await supabase
    .from('cars')
    .update(payload)
    .eq('id', carId)
    .select()
    .single();

  if (error) throw error;

  if (Array.isArray(imageUrls)) {
    await supabase.from('car_images').delete().eq('car_id', carId);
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
    throw new Error('Supabase is required to delete vehicles.');
  }
  const { error } = await supabase.from('cars').delete().eq('id', carId);
  if (error) throw error;
}
