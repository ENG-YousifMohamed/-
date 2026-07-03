'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, Heart, User, Search, Menu, X, 
  Sparkles, Crown 
} from 'lucide-react';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-[#0F0F0F]/95 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Crown className="text-[#8B5CF6] w-8 h-8" />
            <span className="text-2xl font-black tracking-tight">
              ZENT<span className="text-[#8B5CF6]">RA</span>
            </span>
          </Link>

          {/* Links - Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-white/70 hover:text-white transition-colors text-sm font-medium">
              الرئيسية
            </Link>
            <Link href="/shop" className="text-white/70 hover:text-white transition-colors text-sm font-medium">
              المتجر
            </Link>
            <Link href="/about" className="text-white/70 hover:text-white transition-colors text-sm font-medium">
              من نحن
            </Link>
            <Link href="/contact" className="text-white/70 hover:text-white transition-colors text-sm font-medium">
              اتصل بنا
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="text-white/70 hover:text-white transition-colors">
              <Search size={20} />
            </button>
            <button className="text-white/70 hover:text-white transition-colors relative">
              <Heart size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#EC4899] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </button>
            <button className="text-white/70 hover:text-white transition-colors relative">
              <ShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#8B5CF6] text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </button>
            <button className="w-9 h-9 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] flex items-center justify-center text-white font-bold text-sm">
              U
            </button>
            <button 
              className="md:hidden text-white/70 hover:text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden py-6 border-t border-white/5"
          >
            <div className="flex flex-col gap-4">
              <Link href="/" className="text-white/70 hover:text-white transition-colors">الرئيسية</Link>
              <Link href="/shop" className="text-white/70 hover:text-white transition-colors">المتجر</Link>
              <Link href="/about" className="text-white/70 hover:text-white transition-colors">من نحن</Link>
              <Link href="/contact" className="text-white/70 hover:text-white transition-colors">اتصل بنا</Link>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};