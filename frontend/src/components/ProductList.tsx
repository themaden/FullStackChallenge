'use client';

import { useState } from 'react';

import { Product } from '@/src/types';
import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '@/src/redux/features/cartSlice';
import { RootState } from '@/src/redux/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ProductCard from './ProductCard';
import GlassCard from './ui/GlassCard';
import AnimatedButton from './ui/AnimatedButton';
import { Search, ShoppingBag, Send, Filter, AlertCircle, Plus, Zap, ShieldCheck, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductListProps {
  initialProducts: Product[];
}

export default function ProductList({ initialProducts }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const { items, totalAmount } = useSelector((state: RootState) => state.cart);
  const { token, isAuthenticated } = useSelector((state: RootState) => state.auth);

  const filteredProducts = initialProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCheckout = async () => {
    if (!isAuthenticated) {
      alert("Sipariş vermek için lütfen giriş yapın!");
      router.push('/login');
      return;
    }

    if (items.length === 0) return;

    setLoading(true);
    try {
      for (const item of items) {
        const orderData = {
          userId: 1, // Gerçek senaryoda token'dan alınmalı
          productId: item.id,
          quantity: item.quantity,
          unitPrice: item.price
        };

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(orderData),
        });

        if (!res.ok) throw new Error('Sipariş oluşturulamadı');
      }

      dispatch(clearCart());
      router.refresh();
      alert("Siparişiniz başarıyla alındı!");

    } catch (error) {
      console.error(error);
      alert("Bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-16">
      {/* HERO SECTION */}
      <section className="relative -mt-8 py-20 px-4 mb-10 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-50 pointer-events-none" />

        <div className="text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4"
          >
            <Zap className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-white/80 text-xs font-bold tracking-wide uppercase">Yaz Sezonu İndirimleri Başladı</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-tight"
          >
            GELECEĞİ <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">TASARLA.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed"
          >
            En yeni teknoloji ürünleri, sınırlı üretim koleksiyonlar ve <br className="hidden md:block" />
            benzersiz bir alışveriş deneyimi için Future Store'a hoş geldiniz.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 pt-4"
          >
            <Link href="/add">
              <AnimatedButton className="px-8 py-4 text-lg">
                <Plus className="w-5 h-5" />
                <span>Yeni Ürün Ekle</span>
              </AnimatedButton>
            </Link>
            <div className="flex items-center gap-6 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <span>Güvenli Ödeme</span>
              </div>
              <div className="w-px h-4 bg-white/10" />
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Truck className="w-4 h-4 text-blue-400" />
                <span>Hızlı Kargo</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Control Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start sticky top-24 z-30">
        <div className="lg:col-span-8">
          <GlassCard className="p-2 pl-6 flex items-center gap-4 bg-black/60 border-white/10 group focus-within:border-primary/50 transition-colors backdrop-blur-xl">
            <Search className="text-white/30 group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Hangi ürünü arıyorsunuz? (Örn: Laptop, Kulaklık)..."
              className="bg-transparent border-none outline-none text-white w-full py-4 text-lg font-medium placeholder:text-white/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </GlassCard>
        </div>

        <div className="lg:col-span-4">
          <GlassCard className="p-4 bg-black/60 backdrop-blur-xl" gradient>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold leading-none mb-1">Sepetiniz</p>
                  <p className="text-xl font-bold text-white leading-none">{items.length} Ürün</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold leading-none mb-1">Toplam</p>
                <p className="text-2xl font-black text-primary leading-none">{totalAmount.toLocaleString('tr-TR')} ₺</p>
              </div>
            </div>

            <AnimatedButton
              onClick={handleCheckout}
              disabled={items.length === 0 || loading}
              className="w-full py-4 rounded-xl text-lg font-bold shadow-lg shadow-primary/20"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>İşleniyor...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  <span>Siparişi Tamamla</span>
                </>
              )}
            </AnimatedButton>
          </GlassCard>
        </div>
      </div>

      {/* Grid Section */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: idx * 0.05 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <GlassCard className="py-32 flex flex-col items-center text-center bg-white/5 border-dashed border-white/10">
          <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 animate-pulse">
            <Search className="w-10 h-10 text-white/20" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3">Aradığınız Ürün Bulunamadı</h2>
          <p className="text-white/40 max-w-sm mb-8 text-lg">"{searchTerm}" için sonuç bulunamadı. Lütfen yazım hatası yapmadığınızdan emin olun veya farklı kelimeler deneyin.</p>
          <AnimatedButton onClick={() => setSearchTerm('')} variant="outline">
            aramayı temizle
          </AnimatedButton>
        </GlassCard>
      )}
    </div>
  );
}