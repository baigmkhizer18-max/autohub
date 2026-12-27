import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { syncGuestWishlistToSupabase } from '../services/wishlistService';
import { DEMO_USERS } from '../data/demoCars';

const AuthContext = createContext(null);

const USERS_KEY = 'autohub_users_v2';
const SESSION_KEY = 'autohub_session_v2';

// Simple SHA-256 hashing using Web Crypto API so local demo passwords are never stored in plaintext.
async function hashPassword(password) {
  const data = new TextEncoder().encode(`autohub_salt_${password}`);
  const buffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function ensureDemoUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  const [adminHash, sellerHash, customerHash] = await Promise.all([
    hashPassword('Admin@123'),
    hashPassword('Seller@123'),
    hashPassword('Customer@123'),
  ]);
  const seeded = [
    { ...DEMO_USERS[0], password_hash: adminHash },
    { ...DEMO_USERS[1], password_hash: sellerHash },
    { ...DEMO_USERS[2], password_hash: customerHash },
  ];
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(seeded));
  } catch {
    // ignore
  }
  return seeded;
}

function sanitizeUser(u) {
  if (!u) return null;
  const { password_hash: _ignored, ...safe } = u;
  return safe;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadSupabaseProfile = useCallback(async (uid) => {
    if (!isSupabaseConfigured || !uid) {
      setProfile(null);
      return;
    }
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', uid)
      .maybeSingle();
    setProfile(data || null);
  }, []);

  useEffect(() => {
    let active = true;

    if (!isSupabaseConfigured) {
      ensureDemoUsers().then(() => {
        if (!active) return;
        try {
          const saved = localStorage.getItem(SESSION_KEY);
          if (saved) {
            const parsed = JSON.parse(saved);
            setUser(parsed);
            setProfile(parsed);
          }
        } catch {
          // ignore
        }
        setLoading(false);
      });
      return () => {
        active = false;
      };
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!active) return;
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        loadSupabaseProfile(currentUser.id).finally(() => {
          if (active) setLoading(false);
        });
      } else {
        setLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      if (currentUser) {
        if (event === 'SIGNED_IN') {
          await syncGuestWishlistToSupabase(currentUser.id);
        }
        await loadSupabaseProfile(currentUser.id);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [loadSupabaseProfile]);

  const signUp = async ({ email, password, fullName, phone = '', role = 'customer', city = 'Lahore' }) => {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const safeRole = role === 'seller' ? 'seller' : 'customer';

    if (!isSupabaseConfigured) {
      const users = await ensureDemoUsers();
      if (users.some((u) => u.email.toLowerCase() === cleanEmail)) {
        throw new Error('An account with this email already exists.');
      }
      const password_hash = await hashPassword(password);
      const newUser = {
        id: `user-${Date.now()}`,
        full_name: String(fullName || '').trim(),
        email: cleanEmail,
        phone: String(phone || '').trim(),
        role: safeRole,
        city,
        password_hash,
        created_at: new Date().toISOString(),
      };
      const updated = [newUser, ...users];
      localStorage.setItem(USERS_KEY, JSON.stringify(updated));
      const safe = sanitizeUser(newUser);
      localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
      setUser(safe);
      setProfile(safe);
      return { user: safe };
    }

    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: { full_name: fullName, phone, role: safeRole, city },
      },
    });
    if (error) throw error;
    return data;
  };

  const signIn = async ({ email, password }) => {
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!isSupabaseConfigured) {
      const users = await ensureDemoUsers();
      const found = users.find((u) => u.email.toLowerCase() === cleanEmail);
      if (!found) {
        throw new Error('No account found with this email address.');
      }
      const hash = await hashPassword(password);
      if (found.password_hash !== hash) {
        throw new Error('Incorrect password. Please try again.');
      }
      const safe = sanitizeUser(found);
      localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
      setUser(safe);
      setProfile(safe);
      return { user: safe };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    if (!isSupabaseConfigured) {
      localStorage.removeItem(SESSION_KEY);
      setUser(null);
      setProfile(null);
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setUser(null);
    setProfile(null);
  };

  const resetPasswordForEmail = async (email) => {
    if (!isSupabaseConfigured) {
      return { ok: true, demo: true, email };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) throw error;
  };

  const updatePassword = async (newPassword) => {
    if (!isSupabaseConfigured) {
      if (!user) throw new Error('You must be signed in to change your password.');
      const users = await ensureDemoUsers();
      const password_hash = await hashPassword(newPassword);
      const next = users.map((u) => (u.id === user.id ? { ...u, password_hash } : u));
      localStorage.setItem(USERS_KEY, JSON.stringify(next));
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
  };

  const updateProfile = async (updates) => {
    if (!user) return null;
    if (!isSupabaseConfigured) {
      const users = await ensureDemoUsers();
      let updatedSafe = null;
      const next = users.map((u) => {
        if (u.id !== user.id) return u;
        const merged = {
          ...u,
          full_name: updates.full_name ?? u.full_name,
          phone: updates.phone ?? u.phone,
          city: updates.city ?? u.city,
        };
        updatedSafe = sanitizeUser(merged);
        return merged;
      });
      localStorage.setItem(USERS_KEY, JSON.stringify(next));
      if (updatedSafe) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(updatedSafe));
        setUser(updatedSafe);
        setProfile(updatedSafe);
      }
      return updatedSafe;
    }
    const { data, error } = await supabase
      .from('profiles')
      .update({ full_name: updates.full_name, phone: updates.phone })
      .eq('id', user.id)
      .select()
      .single();
    if (error) throw error;
    setProfile(data);
    return data;
  };

  const getAllUsers = useCallback(async () => {
    if (!isSupabaseConfigured) {
      const users = await ensureDemoUsers();
      return users.map(sanitizeUser);
    }
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email, phone, role, created_at')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data || [];
    } catch {
      const users = await ensureDemoUsers();
      return users.map(sanitizeUser);
    }
  }, []);

  const updateUserRole = useCallback(async (userId, role) => {
    if (!isSupabaseConfigured) {
      const users = await ensureDemoUsers();
      const next = users.map((u) => (u.id === userId ? { ...u, role } : u));
      localStorage.setItem(USERS_KEY, JSON.stringify(next));
      return next.map(sanitizeUser);
    }
    const { error } = await supabase.from('profiles').update({ role }).eq('id', userId);
    if (error) throw error;
    return getAllUsers();
  }, [getAllUsers]);

  const role = profile?.role || user?.role || 'customer';
  const isAdmin = role === 'admin';
  const isSeller = role === 'seller' || role === 'admin';
  const isCustomer = Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role,
        isAdmin,
        isSeller,
        isCustomer,
        loading,
        isSupabaseConfigured,
        signUp,
        signIn,
        signOut,
        resetPasswordForEmail,
        updatePassword,
        updateProfile,
        getAllUsers,
        updateUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
