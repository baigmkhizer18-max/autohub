import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import {
  addToUserWishlist,
  fetchNotifications,
  fetchUserWishlistIds,
  markNotificationRead,
  removeFromUserWishlist,
} from '../services/wishlistService';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const [wishlistIds, setWishlistIds] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const userId = user?.id;

  const refreshWishlist = useCallback(async () => {
    setLoading(true);
    try {
      const ids = await fetchUserWishlistIds(userId);
      setWishlistIds(Array.isArray(ids) ? ids : []);
      if (userId) {
        const notifs = await fetchNotifications(userId);
        setNotifications(Array.isArray(notifs) ? notifs : []);
      } else {
        setNotifications([]);
      }
    } catch (err) {
      console.error('Wishlist load error:', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const isWishlisted = useCallback(
    (carId) => wishlistIds.includes(carId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    async (carId) => {
      if (!carId) return;
      const currentlySaved = wishlistIds.includes(carId);
      try {
        if (currentlySaved) {
          setWishlistIds((prev) => prev.filter((id) => id !== carId));
          await removeFromUserWishlist(userId, carId);
        } else {
          setWishlistIds((prev) => (prev.includes(carId) ? prev : [...prev, carId]));
          await addToUserWishlist(userId, carId);
        }
      } catch (err) {
        toast.error(err?.message || 'Could not update wishlist');
        refreshWishlist();
      }
    },
    [wishlistIds, userId, toast, refreshWishlist]
  );

  const markAsRead = async (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
    await markNotificationRead(id);
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        notifications,
        unreadCount,
        loading,
        isWishlisted,
        isInWishlist: isWishlisted,
        toggleWishlist,
        markAsRead,
        refreshWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
}
