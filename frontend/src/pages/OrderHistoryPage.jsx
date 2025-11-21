import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const OrderHistoryPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await api.get('orders/');
                setOrders(response.data.results || response.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch orders", error);
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    if (loading) return <div className="container">Loading orders...</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold mb-8">My Orders</h2>
            {orders.length === 0 ? (
                <p className="text-gray-600">No orders found.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map(order => (
                        <div key={order.id} className="bg-white p-6 rounded-lg shadow-md">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 border-b pb-4">
                                <h3 className="text-xl font-bold mb-2 md:mb-0">Order #{order.id}</h3>
                                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                                    order.status === 'Paid' ? 'bg-green-100 text-green-800' :
                                    order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                                    'bg-yellow-100 text-yellow-800'
                                }`}>{order.status}</span>
                            </div>
                            <div className="mb-4 text-gray-600">
                                <p>Date: {new Date(order.created_at).toLocaleDateString()}</p>
                                <p className="font-bold mt-2">Total: ${order.total_price}</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded">
                                {order.items && order.items.map(item => (
                                    <div key={item.id} className="flex justify-between py-2 border-b last:border-b-0 border-gray-200">
                                        <span>{item.product.name} x {item.quantity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistoryPage;
