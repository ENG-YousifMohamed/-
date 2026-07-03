'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Logo */}
          <div>
            <h2 className="text-2xl font-display font-bold text-gold-400">ZENTRA</h2>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              متجر فاخر يقدم أفضل المنتجات بجودة عالية وتصميم عصري
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <FaYoutube size={20} />
              </a>
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="text-white font-semibold mb-4">روابط سريعة</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/shop" className="hover:text-gold-400 transition-colors">المتجر</Link></li>
              <li><Link href="/about" className="hover:text-gold-400 transition-colors">من نحن</Link></li>
              <li><Link href="/contact" className="hover:text-gold-400 transition-colors">اتصل بنا</Link></li>
              <li><Link href="/blog" className="hover:text-gold-400 transition-colors">المدونة</Link></li>
            </ul>
          </div>

          {/* مساعدة */}
          <div>
            <h3 className="text-white font-semibold mb-4">مساعدة</h3>
            <ul className="space-y-3 text-gray-400">
              <li><Link href="/faq" className="hover:text-gold-400 transition-colors">الأسئلة الشائعة</Link></li>
              <li><Link href="/shipping" className="hover:text-gold-400 transition-colors">الشحن والتوصيل</Link></li>
              <li><Link href="/returns" className="hover:text-gold-400 transition-colors">الإرجاع والاستبدال</Link></li>
              <li><Link href="/privacy" className="hover:text-gold-400 transition-colors">سياسة الخصوصية</Link></li>
            </ul>
          </div>

          {/* تواصل */}
          <div>
            <h3 className="text-white font-semibold mb-4">تواصل معنا</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold-400" />
                <span>info@zentra.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold-400" />
                <span>+966 55 000 0000</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-gold-400" />
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>

        {/* حقوق النشر */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ZENTRA. جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  );
};