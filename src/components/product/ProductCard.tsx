'use client';

import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';

interface ProductCardProps {
  product: any;
  index: number;
}

export const ProductCard = ({ product, index }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/5 hover:border-[#8B5CF6]/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#8B5CF6]/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square overflow-hidden bg-[#0F0F0F]">
        <img
          src={product.images?.[0] || 'https://picsum.photos/400/400'}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        
        {product.comparePrice && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-[#EC4899] to-[#F59E0B] text-white text-xs font-bold px-3 py-1.5 rounded-full">
            -{Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}%
          </div>
        )}

        <button 
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 left-3 p-2 rounded-full backdrop-blur-sm transition-all ${
            liked ? 'bg-[#EC4899] text-white' : 'bg-black/50 text-white/70 hover:text-[#EC4899]'
          }`}
        >
          <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
        </button>

        <div className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 to-transparent transition-all duration-500 ${
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}>
          <button className="w-full py-3 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white rounded-full font-bold text-sm hover:shadow-lg hover:shadow-[#8B5CF6]/30 transition-all flex items-center justify-center gap-2">
            <ShoppingBag size={16} />
            أضف للسلة
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex text-yellow-400 text-sm">
            {[...Array(5)].map((_, i) => (
              <span key={i}>{i < Math.floor(product.rating || 4) ? '★' : '☆'}</span>
            ))}
          </div>
          <span className="text-xs text-white/40">({product.numReviews || 0})</span>
        </div>

        <h3 className="font-bold text-white/90 line-clamp-1">{product.name}</h3>
        <p className="text-xs text-white/40 mt-1">{product.category || 'عام'}</p>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
          <span className="text-xl font-black text-[#A78BFA]">
            ${product.price}
          </span>
          {product.comparePrice && (
            <span className="text-sm text-white/30 line-through">
              ${product.comparePrice}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};