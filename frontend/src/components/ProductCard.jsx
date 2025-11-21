import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="bg-white rounded-lg overflow-hidden shadow-md hover:-translate-y-1 transition-transform duration-200">
            <Link to={`/products/${product.slug}`}>
                <img 
                    src={product.images && product.images.length > 0 ? product.images[0].image : 'https://via.placeholder.com/300'} 
                    alt={product.name} 
                    className="w-full h-64 object-cover"
                />
            </Link>
            <div className="p-4">
                <h3 className="text-lg font-semibold mb-2 truncate"><Link to={`/products/${product.slug}`} className="hover:text-red-500">{product.name}</Link></h3>
                <p className="text-red-500 font-bold mb-4">${product.price}</p>
                <button className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition duration-300" onClick={() => addToCart(product.id)}>Add to Cart</button>
            </div>
        </div>
    );
};

export default ProductCard;
