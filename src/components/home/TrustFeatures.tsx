'use client';

import { Truck, ShieldCheck, RefreshCw, Headphones } from 'lucide-react';

const features = [
  { icon: Truck, title: 'شحن سريع مجاني', desc: 'للطلبات فوق 1000$' },
  { icon: ShieldCheck, title: 'دفع آمن 100%', desc: 'تشفير كامل لبياناتك' },
  { icon: RefreshCw, title: 'إرجاع مجاني', desc: 'استرجاع خلال 30 يوماً' },
  { icon: Headphones, title: 'دعم فني 24/7', desc: 'نحن هنا لمساعدتك' },
];

export const TrustFeatures = () => {
  return (
    <section className="py-8">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-[var(--bg-card)] p-6 rounded-2xl border border-[var(--border-color)] shadow-[var(--shadow-soft)]">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-[var(--primary-color)]">
                <feature.icon size={22} />
              </div>
              <div>
                <h3 className="font-bold text-[var(--text-main)]">{feature.title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};