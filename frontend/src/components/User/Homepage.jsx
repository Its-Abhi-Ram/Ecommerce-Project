import React from 'react';
import ProductGrid from '../components/User/ProductGrid';

export default function HomePage() {
  return (
    <div>
      <header className="bg-blue-600 text-white p-4">My E-Commerce</header>
      <main className="p-6">
        <h1 className="text-3xl font-bold mb-4">Featured Products</h1>
        <ProductGrid />
      </main>
    </div>
  );
}
