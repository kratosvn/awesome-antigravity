import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useAuth();
    const [cart, setCart] = useState({ items: [] });

    useEffect(() => {
        if (user) {
            fetchCart();
        } else {
            setCart({ items: [] });
        }
    }, [user]);

    const fetchCart = async () => {
        try {
            const response = await api.get('orders/cart/');
            setCart(response.data);
        } catch (error) {
            console.error("Failed to fetch cart", error);
        }
    };

    const addToCart = async (productId, quantity = 1) => {
        if (!user) {
            alert("Please login to add items to cart");
            return;
        }
        try {
            const response = await api.post('orders/cart/', { product_id: productId, quantity });
            setCart(response.data);
        } catch (error) {
            console.error("Failed to add to cart", error);
        }
    };

    const removeFromCart = async (productId) => {
        try {
            const response = await api.delete('orders/cart/', { data: { product_id: productId } });
            setCart(response.data);
        } catch (error) {
            console.error("Failed to remove from cart", error);
        }
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
