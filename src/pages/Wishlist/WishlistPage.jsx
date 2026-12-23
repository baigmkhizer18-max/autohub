import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../contexts/WishlistContext';
import { DEMO_CARS } from '../../data/demoCars';
import CarCard from '../../components/common/CarCard';

export default function WishlistPage() {
  const { wishlistIds } = useWishlist();
  const cars = DEMO_CARS.filter((c) => wishlistIds.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading font-extrabold text-3xl text-[#0B2545] dark:text-white mb-2">
        Your Wishlist
      </h1>
      <p className="text-sm text-[#486581] dark:text-[#9FB3C8] mb-8">
        {cars.length} saved {cars.length === 1 ? 'vehicle' : 'vehicles'}
      </p>

      {cars.length === 0 ? (
        <div className="text-center py-16 rounded-2xl bg-white dark:bg-[#10243A] border border-[#D9E2EC] dark:border-white/10">
          <Heart className="w-10 h-10 mx-auto text-[#486581] mb-3" />
          <h2 className="font-heading font-bold text-xl text-[#0B2545] dark:text-white mb-2">
            No saved vehicles yet
          </h2>
          <Link
            to="/browse"
            className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-[#0B2545] text-white text-sm font-semibold"
          >
            Browse Inventory
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      )}
    </div>
  );
}
