import { supabase, isSupabaseConfigured } from '../lib/supabase';

const GUEST_WISHLIST_KEY = 'dealership_guest_wishlist';

export function getGuestWishlistIds() {
  try {
    return JSON.parse(localStorage.getItem(GUEST_WISHLIST_KEY) || '[]');
  } catch {
    return [];
  }
}

export function setGuestWishlistIds(ids) {
  localStorage.setItem(GUEST_WISHLIST_KEY, JSON.stringify([...new Set(ids)]));
}

export async function fetchUserWishlistIds(userId) {
  if (!isSupabaseConfigured || !userId) {
    return getGuestWishlistIds();
  }
  const { data, error } = await supabase
    .from('wishlist')
    .select('car_id')
    .eq('user_id', userId);
  if (error) throw error;
  return (data || []).map((row) => row.car_id);
}

export async function syncGuestWishlistToSupabase(userId) {
  if (!isSupabaseConfigured || !userId) return;
  const guestIds = getGuestWishlistIds();
  if (!guestIds.length) return;

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const validIds = guestIds.filter((id) => uuidRegex.test(id));
  if (validIds.length > 0) {
    const rows = validIds.map((car_id) => ({ user_id: userId, car_id }));
    await supabase.from('wishlist').upsert(rows, { onConflict: 'user_id,car_id' });
  }
  localStorage.removeItem(GUEST_WISHLIST_KEY);
}

export async function addToUserWishlist(userId, carId) {
  if (!isSupabaseConfigured || !userId) {
    const current = getGuestWishlistIds();
    setGuestWishlistIds([...current, carId]);
    return;
  }
  const { error } = await supabase
    .from('wishlist')
    .upsert({ user_id: userId, car_id: carId }, { onConflict: 'user_id,car_id' });
  if (error) throw error;
}

export async function removeFromUserWishlist(userId, carId) {
  if (!isSupabaseConfigured || !userId) {
    const current = getGuestWishlistIds();
    setGuestWishlistIds(current.filter((id) => id !== carId));
    return;
  }
  const { error } = await supabase
    .from('wishlist')
    .delete()
    .eq('user_id', userId)
    .eq('car_id', carId);
  if (error) throw error;
}

export async function fetchNotifications(userId) {
  if (!isSupabaseConfigured || !userId) return [];
  const { data, error } = await supabase
    .from('notifications')
    .select('*, cars(slug, title)')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function markNotificationRead(notificationId) {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', notificationId);
  if (error) throw error;
}
