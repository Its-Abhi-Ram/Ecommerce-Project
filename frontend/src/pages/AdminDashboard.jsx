import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-4 rounded shadow">Total Orders: 120</div>
        <div className="bg-white p-4 rounded shadow">Pending Orders: 5</div>
        <div className="bg-white p-4 rounded shadow">Total Revenue: $12,345</div>
        <div className="bg-white p-4 rounded shadow">Total Products: 50</div>
      </div>
      <div className="flex gap-4">
        <Link to="/admin/products" className="bg-blue-600 text-white px-4 py-2 rounded">Manage Products</Link>
        <Link to="/admin/orders" className="bg-green-600 text-white px-4 py-2 rounded">Manage Orders</Link>
      </div>
    </div>
  );
}
