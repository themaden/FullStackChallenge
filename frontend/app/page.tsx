import Link from 'next/link';
import { Product } from '@/src/types';

async function getProducts(): Promise<Product[]> {
  // SSR ile veri çekme (Cache mekanizmasını 'no-store' yaparak her istekte taze veri almasını sağladık)
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
    cache: 'no-store', 
  });

  if (!res.ok) {
    throw new Error('Ürünler yüklenemedi');
  }

  return res.json();
}

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Ürün Listesi</h1>
        <Link 
          href="/add" 
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Yeni Ürün Ekle
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((product) => (
          <div key={product.id} className="border p-4 rounded shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="text-gray-600 mb-2">{product.description}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-lg font-bold text-green-600">
                {product.price} ₺
              </span>
              <span className="text-sm text-gray-500">
                Stok: {product.stock}
              </span>
            </div>
          </div>
        ))}
        
        {products.length === 0 && (
          <p className="col-span-full text-center text-gray-500">Henüz ürün eklenmemiş.</p>
        )}
      </div>
    </main>
  );
}