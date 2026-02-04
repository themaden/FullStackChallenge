import Link from 'next/link';
import { Product } from '@/src/types';
import ProductList from '@/src/components/ProductList'; // <-- Yeni bileşeni import et

async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
      cache: 'no-store',
    });

    if (!res.ok) return [];

    return res.json();
  } catch (error) {
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Mağaza</h1>
        
        {/* Ürün Ekleme Butonu - Sadece giriş yapanlar için backend korumalı olsa da buton burada durabilir veya client side kontrol eklenebilir. */}
        <Link 
          href="/add" 
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition shadow"
        >
          + Yeni Ürün Ekle
        </Link>
      </div>

      {/* Tüm listeleme mantığı burada */}
      <ProductList initialProducts={products} />
    </main>
  );
}