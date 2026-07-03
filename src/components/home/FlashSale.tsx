'use client';

import { useState, useEffect } from 'react';

export const FlashSale = () => {
  const [time, setTime] = useState({ hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-8">
      <div className="container">
        <div className="bg-gradient-to-r from-red-500 to-red-700 rounded-2xl p-6 text-white">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <h2 className="text-2xl font-extrabold">⚡ عروض الفلاش (تنتهي قريباً)</h2>
            <div className="flex gap-3 text-lg font-bold">
              <div className="bg-white/20 px-4 py-2 rounded-xl text-center">
                <span className="block text-2xl">{String(time.hours).padStart(2, '0')}</span>
                ساعة
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-xl text-center">
                <span className="block text-2xl">{String(time.minutes).padStart(2, '0')}</span>
                دقيقة
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-xl text-center">
                <span className="block text-2xl">{String(time.seconds).padStart(2, '0')}</span>
                ثانية
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};