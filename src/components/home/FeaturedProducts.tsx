'use client';

import { ProductCard } from '../product/ProductCard';

interface FeaturedProductsProps {
  products: any[];
}

export const FeaturedProducts = ({ products }: FeaturedProductsProps) => {
  if (!products || products.length === 0) {
    return (
      <section className="py-20">
        <div className="container text-center">
          <p className="text-white/40">لا توجد منتجات حالياً</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20">
      <div className="container">
        <div className="flex items-center justify-between mb-12">
          <div>
            <span className="text-[#A78BFA] text-sm font-medium tracking-wider uppercase">تشكيلتنا</span>
            <h2 className="text-4xl font-black mt-1">المنتجات <span className="text-[#A78BFA]">المميزة</span></h2>
          </div>
          <button className="text-white/60 hover:text-white transition-colors text-sm font-medium">
            عرض الكل ←
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <ProductCard key={product.id || index} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};