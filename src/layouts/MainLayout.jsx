import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingWhatsApp from '../components/common/FloatingWhatsApp';
import FloatingCompareBar from '../components/common/FloatingCompareBar';
import ScrollProgress from '../components/animations/ScrollProgress';
import StaggeredMenu from '../components/common/StaggeredMenu';
import { useAuth } from '../contexts/AuthContext';

const BASE_MENU_ITEMS = [
  { label: 'Home', ariaLabel: 'Go to home page', link: '/' },
  { label: 'Browse Cars', ariaLabel: 'Browse all vehicles', link: '/browse' },
  { label: 'Showroom', ariaLabel: 'Open virtual showroom', link: '/showroom' },
  { label: 'Brands', ariaLabel: 'Browse by brand', link: '/brands' },
  { label: 'Compare', ariaLabel: 'Compare vehicles', link: '/compare' },
  { label: 'Sell Your Car', ariaLabel: 'Sell your car', link: '/sell-your-car' },
  { label: 'EMI Calculator', ariaLabel: 'Open EMI calculator', link: '/financing' },
  { label: 'About Us', ariaLabel: 'Learn about Auto Hub', link: '/about' },
  { label: 'Contact', ariaLabel: 'Contact Auto Hub', link: '/contact' },
];

const SOCIAL_ITEMS = [
  { label: 'WhatsApp', link: 'https://wa.me/923001234567' },
  { label: 'Instagram', link: 'https://instagram.com' },
  { label: 'Facebook', link: 'https://facebook.com' },
];

export default function MainLayout() {
  const location = useLocation();
  const { user, isSeller, isAdmin } = useAuth();

  const menuItems = [
    ...BASE_MENU_ITEMS,
    ...(user
      ? [{ label: 'Dashboard', ariaLabel: 'Open customer dashboard', link: '/dashboard' }]
      : [{ label: 'Sign In', ariaLabel: 'Sign in to account', link: '/login' }]),
    ...(isSeller ? [{ label: 'Seller Panel', ariaLabel: 'Open seller dashboard', link: '/seller' }] : []),
    ...(isAdmin ? [{ label: 'Admin Panel', ariaLabel: 'Open admin dashboard', link: '/admin' }] : []),
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#E6E0D5] text-[#202020]">
      <ScrollProgress />
      <Navbar />
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={SOCIAL_ITEMS}
        displaySocials={true}
        displayItemNumbering={true}
        hideHeaderLogo={true}
        isFixed={true}
        menuButtonColor="#E6E0D5"
        openMenuButtonColor="#202020"
        changeMenuColorOnOpen={true}
        colors={['#383632', '#202020', '#E6E0D5']}
        accentColor="#5E5950"
      />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <FloatingCompareBar />
      <FloatingWhatsApp />
    </div>
  );
}
