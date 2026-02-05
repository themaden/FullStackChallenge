'use client';

import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/redux/store';
import { logout } from '@/src/redux/features/authSlice';
import { motion } from 'framer-motion';
import { ShoppingCart, User, LogOut, LayoutGrid } from 'lucide-react';
import AnimatedButton from './ui/AnimatedButton';

export default function Navbar() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-4 left-0 right-0 z-50 px-4"
    >
      <div className="container mx-auto">
        <div className="glass-dark rounded-2xl px-6 py-3 flex justify-between items-center bg-black/40 backdrop-blur-xl border border-white/5">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform shadow-[0_0_20px_rgba(139,92,246,0.3)]">
              <LayoutGrid className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Antigravity <span className="text-primary italic">Store</span></span>
          </Link>

          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 text-white/70 hover:text-white transition-colors relative group">
              <ShoppingCart className="w-6 h-6" />
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-in">
                  {items.length}
                </span>
              )}
            </Link>

            <div className="h-6 w-px bg-white/10 mx-2" />

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold">Authenticated</span>
                  <span className="text-sm font-medium text-white/90">User</span>
                </div>
                <AnimatedButton
                  variant="ghost"
                  size="sm"
                  onClick={() => dispatch(logout())}
                  className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </AnimatedButton>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login">
                  <AnimatedButton variant="ghost" size="sm" className="text-white/70">
                    Login
                  </AnimatedButton>
                </Link>
                <Link href="/register">
                  <AnimatedButton variant="primary" size="sm">
                    Register
                  </AnimatedButton>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}