import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';

const ProductDetailPage = () => {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`products/${slug}/`);
                setProduct(response.data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch product", error);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    if (loading) return <div className="container">Loading...</div>;
    if (!product) return <div className="container">Product not found</div>;

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="w-full">
                    <img 
                        src={product.images && product.images.length > 0 ? product.images[0].image : 'https://via.placeholder.com/500'} 
                        alt={product.name} 
                        className="w-full rounded-lg shadow-md"
                    />
                </div>
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">{product.name}</h1>
                    <p className="text-2xl text-red-500 font-bold">${product.price}</p>
                    <div className="text-gray-700 leading-relaxed">
                        <p>{product.description}</p>
                    </div>
                    <div className="pt-4">
                        <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded transition duration-300" onClick={() => addToCart(product.id)}>Add to Cart</button>
                    </div>
                    <div className="text-sm text-gray-500 space-y-2 border-t pt-4 mt-8">
                        <p>Category: {product.category ? product.category.name : 'Uncategorized'}</p>
                        <p>Brand: {product.brand ? product.brand.name : 'Unknown'}</p>
                        <p>Stock: {product.stock > 0 ? 'In Stock' : 'Out of Stock'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
