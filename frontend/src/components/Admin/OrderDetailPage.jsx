import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function OrderDetailPage({ orderId }) {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get(`/api/admin/orders/${orderId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrder(res.data);
    };
    fetchOrder();
  }, [orderId]);

  if (!order) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Order {order.id}</h1>
      <p>Customer: {order.customerEmail}</p>
      <p>Status: {order.status}</p>
      <h2 className="mt-4 font-bold">Items:</h2>
      <ul>
        {order.items.map(i => <li key={i.id}>{i.name} x {i.quantity}</li>)}
      </ul>
    </div>
  );
}
