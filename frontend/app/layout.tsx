import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ReduxProvider } from '@/src/redux/provider'; // <-- EKLE
import Navbar from '@/src/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'E-Commerce App',
  description: 'Stage 2 Challenge',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Tüm uygulamayı Redux ile sarmalıyoruz */}
        <ReduxProvider>
          <Navbar/>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}