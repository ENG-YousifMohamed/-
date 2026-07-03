'use client';

import { motion } from 'framer-motion';
import { Laptop, Smartphone, Headphones, Monitor, Layers } from 'lucide-react';

const categories = [
  { name: 'لاب توب', icon: Laptop, color: 'from-blue-500 to-cyan-500' },
  { name: 'موبايل', icon: Smartphone, color: 'from-purple-500 to-pink-500' },
  { name: 'سماعات', icon: Headphones, color: 'from-emerald-500 to-teal-500' },
  { name: 'شاشات', icon: Monitor, color: 'from-orange-500 to-red-500' },
  { name: 'عرض الكل', icon: Layers, color: 'from-gray-500 to-slate-500' },
];

interface CategoriesSectionProps {
  onSelectCategory?: (category: string) => void;
}

export const CategoriesSection = ({ onSelectCategory }: CategoriesSectionProps) => {
  return (
    <section id="categories" className="py-16">
      <div className="container">
        <h2 className="text-3xl font-extrabold text-center mb-10 text-[var(--text-main)]">
          تسوق حسب القسم
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {categories.map((cat, index) => (
            <motion.button
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => onSelectCategory?.(cat.name)}
              className={`bg-gradient-to-br ${cat.color} p-6 rounded-2xl text-white text-center shadow-lg hover:shadow-xl transition-all`}
            >
              <cat.icon size={32} className="mx-auto mb-3" />
              <h3 className="font-bold">{cat.name}</h3>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};