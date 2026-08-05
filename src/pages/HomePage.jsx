import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CategoryGrid from '../components/home/CategoryGrid';
import PromoBanner from '../components/home/PromoBanner';
import Testimonials from '../components/home/Testimonials';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <PromoBanner />
      <Testimonials />
    </motion.div>
  );
}
