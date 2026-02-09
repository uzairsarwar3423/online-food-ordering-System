import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/common/Navbar';
import Footer from '@/components/common/Footer';
import FloatingCart from '@/components/features/FloatingCart';
import { AuthProvider } from '@/components/common/AuthProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'FoodGo | Premium Online Food Delivery',
  description: 'Order your favorite food online with lightning fast delivery and premium quality.',
  keywords: 'food delivery, online ordering, KFC style, dominoes style, pizza, burgers',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable}`}>
        <AuthProvider>
          <Navbar />
          <main style={{ paddingTop: '80px', minHeight: 'calc(100vh - 80px)' }}>
            {children}
          </main>
          <FloatingCart />
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
