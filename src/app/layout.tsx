import type { Metadata } from 'next';
import { Cairo, Playfair_Display } from 'next/font/google';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-cairo',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: 'ZENTRA | متجر فاخر',
  description: 'اكتشف عالم الأناقة والجودة الفاخرة',
  keywords: 'متجر فاخر, تسوق, أزياء, منتجات فاخرة',
  openGraph: {
    title: 'ZENTRA | متجر فاخر',
    description: 'اكتشف عالم الأناقة والجودة الفاخرة',
    url: 'https://zentra.com',
    siteName: 'ZENTRA',
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${playfair.variable}`}>
      <body className="font-arabic antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}