'use client';

import { useState } from 'react';
import { Product } from '@/src/types';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/src/redux/features/cartSlice';
import { RootState } from '@/src/redux/store';

interface ProductListProps {
  initialProducts: Product[];
}

export default function ProductList({ initialProducts }: ProductListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortType, setSortType] = useState('newest'); // newest, priceAsc, priceDesc
  const dispatch = useDispatch();

  // Cart'taki toplam ürün sayısını göstermek için (Opsiyonel görsel detay)
  const cartItemsCount = useSelector((state: RootState) => state.cart.items.length);

  // Filtreleme ve Sıralama Mantığı
  const filteredProducts = initialProducts
    .filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === 'priceAsc') return (a.price ?? 0) - (b.price ?? 0);
      if (sortType === 'priceDesc') return (b.price ?? 0) - (a.price ?? 0);
      // Default newest
      return (b.id ?? 0) - (a.id ?? 0);
    });

  return (
    <div>
      {/* Üst Bar: Arama, Sıralama ve Sepet Özeti */}
      <div className="bg-white p-4 rounded shadow mb-6 flex flex-col md:flex-row gap-4 justify-between items-center">
        <input
          type="text"
          placeholder="Ürün ara..."
          className="border p-2 rounded w-full md:w-1/3 text-black"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="flex items-center gap-4">
          <select
            className="border p-2 rounded text-black"
            value={sortType}
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="newest">En Yeniler</option>
            <option value="priceAsc">Fiyat (Artan)</option>
            <option value="priceDesc">Fiyat (Azalan)</option>
          </select>

          <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded font-bold">
            Sepet: {cartItemsCount} Ürün
          </div>
        </div>
      </div>

      {/* Ürün Listesi */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProducts.map((product) => (
          <div key={product.id} className="border p-4 rounded shadow hover:shadow-lg transition bg-white">
            <h2 className="text-xl font-semibold text-gray-800">{product.name}</h2>
            <p className="text-gray-600 mb-2">{product.description}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-lg font-bold text-green-600">
                {product.price} ₺
              </span>
              <span className="text-sm text-gray-500">
                Stok: {product.stock}
              </span>
            </div>

            <button
              onClick={() => dispatch(addToCart(product))}
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Sepete Ekle
            </button>
          </div>
        ))}

        {filteredProducts.length === 0 && (
          <p className="col-span-full text-center text-gray-500 py-10">Aradığınız kriterlere uygun ürün bulunamadı.</p>
        )}
      </div>
    </div>
  );
}