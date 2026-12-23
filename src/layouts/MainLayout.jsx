import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingWhatsApp from '../components/common/FloatingWhatsApp';
import ScrollProgress from '../components/animations/ScrollProgress';
import ClickSpark from '../components/animations/ClickSpark';

export default function MainLayout() {
  const location = useLocation();

  return (
    <ClickSpark sparkColor="#D9E2EC" sparkCount={7} sparkRadius={16}>
      <ScrollProgress />
      <div className="min-h-screen flex flex-col bg-[#F4F7FA] dark:bg-[#07111F] text-[#172B40] dark:text-[#F4F7FA]">
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </ClickSpark>
  );
}
