'use client';

import { useState } from 'react';
import { Product } from '@/src/types';
import { useDispatch } from 'react-redux';
import { addToCart } from '@/src/redux/features/cartSlice';
import GlassCard from './ui/GlassCard';
import AnimatedButton from './ui/AnimatedButton';
import { ShoppingCart, Package, Info } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const dispatch = useDispatch();

    return (
        <GlassCard className="h-full flex flex-col group relative overflow-visible" hover={{ y: -10 }}>
            {/* Hover Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

            {/* Product Image Placeholder with Gradient */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-2xl bg-gradient-to-br from-white/5 to-white/10 flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />

                <Package className="w-20 h-20 text-white/10 group-hover:text-white/30 group-hover:scale-110 transition-all duration-500" />

                <div className="absolute top-4 right-4 z-10">
                    <span className={product.stock > 0 ? "bg-green-500 text-black text-[10px] font-black px-3 py-1.5 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.4)]" : "bg-red-500 text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.4)]"}>
                        {product.stock > 0 ? `STOK: ${product.stock}` : 'TÜKENDİ'}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <div className="mb-6">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                    <p className="text-white/50 text-sm line-clamp-2 leading-relaxed h-10">
                        {product.description || "Bu premium ürün için henüz detaylı bir açıklama eklenmedi."}
                    </p>
                </div>

                <div className="mt-auto pt-6 border-t border-white/5">
                    <div className="flex justify-between items-end mb-6">
                        <div className="flex flex-col">
                            <span className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-1">Nakit Fiyat</span>
                            <span className="text-3xl font-black text-white tracking-tight">{product.price.toLocaleString('tr-TR')} ₺</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <AnimatedButton
                            onClick={() => dispatch(addToCart(product))}
                            disabled={product.stock === 0}
                            className="flex-1 py-3 text-sm"
                            variant="primary"
                        >
                            <ShoppingCart className="w-4 h-4" />
                            <span>Sepete Ekle</span>
                        </AnimatedButton>
                        <AnimatedButton
                            variant="secondary"
                            className="px-4 bg-white/5 hover:bg-white/10"
                        >
                            <Info className="w-4 h-4" />
                        </AnimatedButton>
                    </div>
                </div>
            </div>
        </GlassCard>
    );
}
