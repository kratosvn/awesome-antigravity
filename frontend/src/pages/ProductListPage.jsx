import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

const ProductListPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ category: '', search: '' });

    useEffect(() => {
        fetchProducts();
    }, [filters]);

    const fetchProducts = async () => {
        try {
            let query = '?';
            if (filters.category) query += `category=${filters.category}&`;
            if (filters.search) query += `search=${filters.search}&`;
            
            const response = await api.get(`products/${query}`);
            setProducts(response.data.results || response.data); // Handle pagination if present
            setLoading(false);
        } catch (error) {
            console.error("Failed to fetch products", error);
            setLoading(false);
        }
    };

    const handleSearchChange = (e) => {
        setFilters({ ...filters, search: e.target.value });
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    value={filters.search}
                    onChange={handleSearchChange}
                    className="w-full md:w-1/3 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                {/* Add category filter dropdown here if needed */}
            </div>
            {loading ? (
                <p className="text-center text-gray-500">Loading products...</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProductListPage;
