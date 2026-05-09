import type { Metadata } from 'next';
import { Inter, Playfair_Display, Cormorant_Garamond } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default:
      (process.env.NEXT_PUBLIC_BUSINESS_NAME || 'Aurum & Argentum') +
      ' — Timeless Elegance in Gold & Silver',
    template: `%s | ${process.env.NEXT_PUBLIC_BUSINESS_NAME || 'Aurum & Argentum'}`,
  },
  description:
    'Discover an exquisite collection of handcrafted gold and silver jewelry, coins, and bullion. Timeless elegance, uncompromising quality.',
  keywords: [
    'gold jewelry',
    'silver jewelry',
    'gold coins',
    'silver bullion',
    'luxury jewelry',
    'Pakistan gold',
    'Karachi gold',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1F1F1F',
              color: '#fff',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              borderRadius: 0,
              padding: '14px 18px',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#D4AF37', secondary: '#0A0A0A' } },
          }}
        />
      </body>
    </html>
  );
}
