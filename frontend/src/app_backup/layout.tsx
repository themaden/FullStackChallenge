import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ReduxProvider } from '@/src/redux/provider';
import Navbar from '@/src/components/Navbar';
import GradientBackground from '@/src/components/ui/GradientBackground';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Antigravity Store | Modern E-Commerce',
  description: 'A premium full-stack e-commerce experience.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0a0a0c] text-white min-h-screen selection:bg-primary/30`}>
        <ReduxProvider>
          <GradientBackground />
          <Navbar />
          <main className="pt-28 pb-12">
            {children}
          </main>
        </ReduxProvider>
      </body>
    </html>
  );
}