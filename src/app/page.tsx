import Hero from '@/components/features/Hero';
import Categories from '@/components/features/Categories';
import BestSellers from '@/components/features/BestSellers';

export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <BestSellers />
      {/* 
        Future sections:
        - Why Choose Us
        - App Download
        - Footer
      */}
    </div>
  );
}
