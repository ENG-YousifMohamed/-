'use client';

import { Truck, Shield, RefreshCw, Headphones } from 'lucide-react';

const features = [
  { icon: Truck, title: 'شحن سريع مجاني', desc: 'للطلبات فوق 500$' },
  { icon: Shield, title: 'دفع آمن 100%', desc: 'تشفير كامل لبياناتك' },
  { icon: RefreshCw, title: 'إرجاع مجاني', desc: 'استرجاع خلال 30 يوم' },
  { icon: Headphones, title: 'دعم فني 24/7', desc: 'نحن هنا لمساعدتك' },
];

export const Features = () => {
  return (
    <section className="py-16 border-t border-white/5">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-4 p-4 rounded-2xl bg-[#1A1A1A]/50 border border-white/5 hover:border-[#8B5CF6]/30 transition-all">
              <div className="w-12 h-12 rounded-full bg-[#8B5CF6]/20 flex items-center justify-center text-[#A78BFA]">
                <feature.icon size={22} />
              </div>
              <div>
                <h3 className="font-bold text-sm">{feature.title}</h3>
                <p className="text-xs text-white/40">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};