import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CartPage = () => {
    const { cart, removeFromCart } = useCart();
    const navigate = useNavigate();

    const total = cart.items ? cart.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0) : 0;

    if (!cart.items || cart.items.length === 0) {
        return (
            <div className="container mx-auto px-4 py-16 text-center">
                <h2 className="text-3xl font-bold mb-4">Your Cart is Empty</h2>
                <Link to="/products" className="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded transition duration-300">Go Shopping</Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h2 className="text-3xl font-bold mb-8">Shopping Cart</h2>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {cart.items.map(item => (
                    <div key={item.id} className="flex items-center p-6 border-b border-gray-200 last:border-b-0">
                        <img 
                            src={item.product.images && item.product.images.length > 0 ? item.product.images[0].image : 'https://via.placeholder.com/100'} 
                            alt={item.product.name} 
                            className="w-20 h-20 object-cover rounded mr-6"
                        />
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold">{item.product.name}</h3>
                            <p className="text-gray-600">${item.product.price}</p>
                            <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                        </div>
                        <button className="text-red-500 hover:text-red-700 font-medium" onClick={() => removeFromCart(item.product.id)}>Remove</button>
                    </div>
                ))}
            </div>
            <div className="mt-8 flex justify-end items-center gap-4">
                <h3 className="text-2xl font-bold">Total: ${total.toFixed(2)}</h3>
                <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded transition duration-300" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
            </div>
        </div>
    );
};

export default CartPage;
