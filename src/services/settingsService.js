import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  BRAND_NAME_PLACEHOLDER,
  DEFAULT_EMAIL,
  DEFAULT_PHONE,
  DEFAULT_WHATSAPP,
} from '../config/constants';

export const DEFAULT_SETTINGS = {
  dealership_name: BRAND_NAME_PLACEHOLDER,
  tagline: 'FIND YOUR DRIVE. LIVE YOUR DREAM.',
  phone: DEFAULT_PHONE,
  whatsapp_number: DEFAULT_WHATSAPP,
  email: DEFAULT_EMAIL,
  address: 'Showroom Address Placeholder, Main Boulevard',
  business_hours: 'Mon - Sat: 10:00 AM - 8:00 PM',
  map_embed_url: '',
  hero_title: 'DRIVE YOUR DREAM.',
  hero_subtitle:
    'Explore inspected, certified, and transparently priced vehicles curated for discerning drivers at AUTOHUB.',
};

export async function fetchDealershipSettings() {
  if (!isSupabaseConfigured) {
    try {
      const saved = localStorage.getItem('demo_dealership_settings');
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  const { data, error } = await supabase
    .from('dealership_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle();

  if (error || !data) return DEFAULT_SETTINGS;
  return { ...DEFAULT_SETTINGS, ...data };
}

export async function updateDealershipSettings(payload) {
  if (!isSupabaseConfigured) {
    localStorage.setItem('demo_dealership_settings', JSON.stringify(payload));
    return { ...DEFAULT_SETTINGS, ...payload };
  }

  const { data, error } = await supabase
    .from('dealership_settings')
    .upsert({ id: 1, ...payload, updated_at: new Date().toISOString() })
    .select()
    .single();

  if (error) throw error;
  return data;
}
