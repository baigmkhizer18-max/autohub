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

  const refreshWishlist = useCallback(async () => {
    setLoading(true);
    try {
      const ids = await fetchUserWishlistIds(user?.id);
      setWishlistIds(ids);
      if (user?.id) {
        const notifs = await fetchNotifications(user.id);
        setNotifications(notifs);
      } else {
        setNotifications([]);
      }
    } catch (err) {
      console.error('Wishlist load error:', err);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const isWishlisted = useCallback(
    (carId) => wishlistIds.includes(carId),
    [wishlistIds]
  );

  const toggleWishlist = async (carId, carTitle = 'Vehicle') => {
    const currentlySaved = wishlistIds.includes(carId);
    try {
      if (currentlySaved) {
        setWishlistIds((prev) => prev.filter((id) => id !== carId));
        await removeFromUserWishlist(user?.id, carId);
        toast.info(`Removed ${carTitle} from wishlist`);
      } else {
        setWishlistIds((prev) => [...prev, carId]);
        await addToUserWishlist(user?.id, carId);
        toast.success(`Saved ${carTitle} to wishlist`);
      }
    } catch (err) {
      toast.error(err.message || 'Could not update wishlist');
      refreshWishlist();
    }
  };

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
