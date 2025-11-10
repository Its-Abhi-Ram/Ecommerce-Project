import React, { useState } from 'react';
import axios from 'axios';

export default function ProductForm({ product, onClose }) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    price: product?.price || '',
    stock: product?.stock || '',
    description: product?.description || ''
  });

  const handleChange = (e) => setFormData({...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('adminToken');
    if (product) {
      await axios.put(`/api/admin/products/${product.id}`, formData, { headers: { Authorization: `Bearer ${token}` } });
    } else {
      await axios.post('/api/admin/products', formData, { headers: { Authorization: `Bearer ${token}` } });
    }
    onClose();
  };

  return (
    <div className="bg-white p-6 rounded shadow mb-4">
      <h2 className="text-xl font-bold mb-2">{product ? 'Edit Product' : 'Add Product'}</h2>
      <form onSubmit={handleSubmit} className="grid gap-2">
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="border p-2 rounded"/>
        <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} className="border p-2 rounded"/>
        <input name="stock" type="number" placeholder="Stock" value={formData.stock} onChange={handleChange} className="border p-2 rounded"/>
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} className="border p-2 rounded"/>
        <div className="flex gap-2 mt-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
          <button type="button" onClick={onClose} className="bg-gray-400 text-white px-4 py-2 rounded">Cancel</button>
        </div>
      </form>
    </div>
  );
}
