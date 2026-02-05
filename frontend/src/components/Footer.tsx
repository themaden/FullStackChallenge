'use client';

import { Github, Twitter, Linkedin, Heart } from 'lucide-react';
import Link from 'next/link';
import GlassCard from './ui/GlassCard';

export default function Footer() {
    return (
        <footer className="mt-20 border-t border-white/5 relative z-10">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 py-12 relative">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
                    <div className="md:col-span-1">
                        <h3 className="text-2xl font-black text-white mb-4 tracking-tighter">
                            FUTURE <span className="text-primary italic">STORE</span>
                        </h3>
                        <p className="text-white/40 text-sm leading-relaxed">
                            Yeni nesil alışveriş deneyimi. En son teknoloji ürünleri, premium hizmet kalitesi ve geleceğin tasarımı ile burada.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Hızlı Bağlantılar</h4>
                        <ul className="space-y-2 text-sm text-white/50">
                            <li><Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link></li>
                            <li><Link href="/login" className="hover:text-primary transition-colors">Giriş Yap</Link></li>
                            <li><Link href="/register" className="hover:text-primary transition-colors">Kayıt Ol</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">İletişim</h4>
                        <ul className="space-y-2 text-sm text-white/50">
                            <li>İstanbul, Türkiye</li>
                            <li>destek@futurestore.com</li>
                            <li>+90 555 123 45 67</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-4">Takip Et</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-white transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-white transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-primary hover:text-white transition-all">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 text-center">
                    <p className="text-white/30 text-xs flex items-center justify-center gap-1">
                        &copy; 2024 Future Store. Tüm hakları saklıdır.
                        <span className="hidden md:inline-flex items-center gap-1 ml-4">
                            Sevgiyle tasarlandı <Heart className="w-3 h-3 text-red-500 fill-current" />
                        </span>
                    </p>
                </div>
            </div>
        </footer>
    );
}
