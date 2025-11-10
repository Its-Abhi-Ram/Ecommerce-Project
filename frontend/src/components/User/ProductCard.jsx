import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="border p-4 rounded shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover mb-2" />
      <h2 className="font-bold">{product.name}</h2>
      <p>${product.price}</p>
      <Link to={`/product/${product.id}`} className="mt-2 inline-block bg-blue-600 text-white px-4 py-1 rounded">
        View Details
      </Link>
    </div>
  );
}
