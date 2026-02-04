'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useSelector } from 'react-redux'; // EKLE
import { RootState } from '@/src/redux/store'; // EKLE
import { useEffect } from 'react'; // EKLE

export default function AddProduct() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    stock: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          stock: Number(formData.stock),
        }),
      });

      if (res.ok) {
        router.push('/'); // Başarılıysa anasayfaya yönlendir
        router.refresh(); // Anasayfa verisini tazele
      } else {
        alert('Hata oluştu');
      }
    } catch (error) {
      console.error(error);
      alert('Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container mx-auto p-4 max-w-lg">
      <Link href="/" className="text-blue-600 hover:underline mb-4 block">
        &larr; Listeye Dön
      </Link>
      
      <h1 className="text-2xl font-bold mb-6">Yeni Ürün Ekle</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Ürün Adı</label>
          <input
            type="text"
            required
            className="w-full border p-2 rounded text-black"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Fiyat</label>
          <input
            type="number"
            required
            step="0.01"
            className="w-full border p-2 rounded text-black"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Açıklama</label>
          <textarea
            required
            className="w-full border p-2 rounded text-black"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Stok Adedi</label>
          <input
            type="number"
            required
            className="w-full border p-2 rounded text-black"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'Ekleniyor...' : 'Kaydet'}
        </button>
      </form>
    </main>
  );
}