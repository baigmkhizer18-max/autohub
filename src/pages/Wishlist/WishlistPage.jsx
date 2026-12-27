import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '../../contexts/WishlistContext';
import { fetchCars } from '../../services/carService';
import { DEMO_CARS } from '../../data/demoCars';
import CarCard from '../../components/common/CarCard';

export default function WishlistPage() {
  const { wishlistIds } = useWishlist();
  const [allCars, setAllCars] = useState(DEMO_CARS);

  useEffect(() => {
    fetchCars()
      .then((res) => {
        if (Array.isArray(res?.data) && res.data.length > 0) setAllCars(res.data);
      })
      .catch(() => {});
  }, []);

  const cars = allCars.filter((c) => wishlistIds.includes(c.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <span className="text-xs font-semibold uppercase tracking-widest text-[#202020]">
        Saved Favorites
      </span>
      <h1 className="font-heading font-extrabold text-3xl text-[#202020] mt-1 mb-2">
        Your Wishlist
      </h1>
      <p className="text-sm text-[#5E5950] mb-8">
        {cars.length} saved {cars.length === 1 ? 'vehicle' : 'vehicles'}
      </p>

      {cars.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-2xl bg-white border border-[#D5CEC0]">
          <span className="w-12 h-12 mx-auto rounded-2xl bg-[#E6E0D5] text-[#202020] flex items-center justify-center mb-4">
            <Heart className="w-6 h-6" />
          </span>
          <h2 className="font-heading font-bold text-xl text-[#202020] mb-2">
            No saved vehicles yet
          </h2>
          <p className="text-sm text-[#5E5950] mb-5">
            Tap the heart icon on any listing to save it here for quick comparison.
          </p>
          <Link
            to="/browse"
            className="inline-block px-6 py-2.5 rounded-xl bg-[#202020] text-white text-sm font-semibold hover:bg-[#383632]"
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
