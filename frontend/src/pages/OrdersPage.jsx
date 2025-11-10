import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const token = localStorage.getItem('adminToken');
    const res = await axios.get('/api/admin/orders', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setOrders(res.data);
  };

  const updateStatus = async (id, status) => {
    const token = localStorage.getItem('adminToken');
    await axios.put(`/api/admin/orders/${id}/status`, { status }, { headers: { Authorization: `Bearer ${token}` } });
    fetchOrders();
  };

  useEffect(() => { fetchOrders(); }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <table className="w-full bg-white rounded shadow overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Order ID</th>
            <th className="p-2">Customer</th>
            <th className="p-2">Total</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-t">
              <td className="p-2">{o.id}</td>
              <td className="p-2">{o.customerEmail}</td>
              <td className="p-2">${o.total}</td>
              <td className="p-2">{o.status}</td>
              <td className="p-2">
                <select value={o.status} onChange={e => updateStatus(o.id, e.target.value)} className="border p-1 rounded">
                  <option>Pending</option>
                  <option>Processing</option>
                  <option>Shipped</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
