import { useAuth } from '../../contexts/AuthContext';
import { useWishlist } from '../../contexts/WishlistContext';

export default function CustomerDashboardPage() {
  const { user, signOut } = useAuth();
  const { wishlistIds } = useWishlist();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white">
            Customer Dashboard
          </h1>
          <p className="text-sm text-[#486581] dark:text-[#9FB3C8]">{user?.email}</p>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="px-4 py-2 rounded-xl border border-[#D9E2EC] dark:border-white/15 text-sm font-semibold"
        >
          Sign Out
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <div className="text-sm text-[#486581] dark:text-[#9FB3C8]">Saved Wishlist Cars</div>
          <div className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mt-1">
            {wishlistIds.length}
          </div>
        </div>
      </div>
    </div>
  );
}
