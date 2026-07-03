import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/home/HeroSection';
import { Features } from '@/components/home/Features';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';

// بيانات مؤقتة
const products = [
  {
    id: '1',
    name: 'سماعة لاسلكية فاخرة',
    slug: 'wireless-headphones',
    price: 299,
    comparePrice: 399,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop'],
    rating: 4.8,
    numReviews: 124,
    category: 'إلكترونيات',
  },
  {
    id: '2',
    name: 'ساعة ذكية أنيقة',
    slug: 'smart-watch',
    price: 459,
    comparePrice: 599,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'],
    rating: 4.9,
    numReviews: 89,
    category: 'إلكترونيات',
  },
  {
    id: '3',
    name: 'حقيبة جلدية فاخرة',
    slug: 'leather-bag',
    price: 189,
    comparePrice: 249,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop'],
    rating: 4.7,
    numReviews: 56,
    category: 'أزياء',
  },
  {
    id: '4',
    name: 'نظارة شمسية عصرية',
    slug: 'sunglasses',
    price: 159,
    comparePrice: 199,
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'],
    rating: 4.6,
    numReviews: 78,
    category: 'أزياء',
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <Features />
        <FeaturedProducts products={products} />
      </main>
    </>
  );
}