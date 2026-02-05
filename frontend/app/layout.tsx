import { Geist } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/src/redux/provider";
import GradientBackground from "@/src/components/ui/GradientBackground";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata = {
  title: "Future Store | Yeni Nesil Alışveriş",
  description: "En son teknoloji ürünleri ve premium alışveriş deneyimi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${geist.className} bg-background text-foreground antialiased min-h-screen relative flex flex-col`}>
        <ReduxProvider>
          <GradientBackground />

          <Navbar />

          <main className="flex-grow pt-28 pb-10 max-w-7xl mx-auto w-full px-4 md:px-8 relative z-10">
            {children}
          </main>

          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}