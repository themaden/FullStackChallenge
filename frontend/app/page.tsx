import Link from 'next/link';
import { Product } from '@/src/types'
import ProductList from '@/src/components/ProductList';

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
      <ProductList initialProducts={products} />
    </main>
  );
}