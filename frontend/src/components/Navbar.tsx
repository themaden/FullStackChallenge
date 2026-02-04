'use client';

import Link from 'next/link';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/src/redux/store';
import { logout } from '@/src/redux/features/authSlice';

export default function Navbar() {
  const { isAuthenticated, token } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  return (
    <nav className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">E-Commerce</Link>
        
        <div className="space-x-4">
          {isAuthenticated ? (
            <>
              <span className="text-gray-300">Hoşgeldin!</span>
              <button 
                onClick={() => dispatch(logout())}
                className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
              >
                Çıkış
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:text-gray-300">Giriş</Link>
              <Link href="/register" className="hover:text-gray-300">Kayıt Ol</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}