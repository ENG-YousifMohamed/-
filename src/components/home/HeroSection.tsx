'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Crown, Zap } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* خلفية متحركة */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#8B5CF6]/20 via-transparent to-[#EC4899]/20" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#8B5CF6]/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#EC4899]/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#8B5CF6]/10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-[#8B5CF6]/20 backdrop-blur-sm border border-[#8B5CF6]/30 px-4 py-2 rounded-full text-sm font-medium text-[#A78BFA] mb-6"
            >
              <Sparkles size={16} />
              <span>المجموعة الحصرية 2026</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] mb-6"
            >
              اكتشف عالم
              <br />
              <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#EC4899] bg-clip-text text-transparent">
                الأناقة الفاخرة
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-white/60 max-w-md mb-8 leading-relaxed"
            >
              تشكيلة استثنائية من المنتجات الفاخرة التي تجمع بين الجودة العالية والتصميم العصري الأنيق
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/shop">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] text-white px-8 py-4 rounded-full font-bold shadow-lg shadow-[#8B5CF6]/25 hover:shadow-[#8B5CF6]/50 transition-all flex items-center gap-2"
                >
                  تسوق الآن
                  <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              <button className="px-8 py-4 rounded-full font-bold border border-white/20 text-white hover:bg-white/10 transition-all">
                استكشف
              </button>
            </motion.div>

            {/* إحصائيات */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-12 mt-12 pt-8 border-t border-white/10"
            >
              <div>
                <div className="text-3xl font-black text-[#A78BFA]">50K+</div>
                <div className="text-sm text-white/40">عميل سعيد</div>
              </div>
              <div>
                <div className="text-3xl font-black text-[#A78BFA]">200+</div>
                <div className="text-sm text-white/40">منتج مميز</div>
              </div>
              <div>
                <div className="text-3xl font-black text-[#A78BFA] flex items-center gap-1">
                  4.9 <span className="text-yellow-400 text-xl">★</span>
                </div>
                <div className="text-sm text-white/40">تقييم العملاء</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#8B5CF6]/30 to-[#EC4899]/30 rounded-full blur-3xl" />
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl shadow-[#8B5CF6]/20">
                <img
                  src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800&h=800&fit=crop"
                  alt="Hero"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* بطاقة عائمة */}
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-8 -right-8 bg-[#1A1A1A]/90 backdrop-blur-xl p-5 rounded-2xl border border-white/10 shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-r from-[#8B5CF6] to-[#EC4899] rounded-full flex items-center justify-center">
                    <Crown className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40">خصم خاص</p>
                    <p className="text-2xl font-black text-[#A78BFA]">50%</p>
                  </div>
                </div>
              </motion.div>

              {/* بطاقة ثانية */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-8 -left-8 bg-[#1A1A1A]/90 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-full flex items-center justify-center">
                    <Zap className="text-[#A78BFA]" size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-white/40">توصيل مجاني</p>
                    <p className="text-sm font-bold text-white">أول طلب</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};