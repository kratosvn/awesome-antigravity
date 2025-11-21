import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="min-h-screen bg-gray-100">
            <section className="relative bg-gray-900 text-white py-32 text-center" style={{backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1626224583764-847890e058f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">Elevate Your Game</h1>
                    <p className="text-xl md:text-2xl mb-8">Premium Badminton Gear for Professionals and Enthusiasts</p>
                    <Link to="/products" className="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded transition duration-300">Shop Now</Link>
                </div>
            </section>
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Featured Categories</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
                            <h3 className="text-xl font-bold mb-4">Rackets</h3>
                            <Link to="/products?category=rackets" className="text-red-500 font-semibold hover:underline">View Collection</Link>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
                            <h3 className="text-xl font-bold mb-4">Shoes</h3>
                            <Link to="/products?category=shoes" className="text-red-500 font-semibold hover:underline">View Collection</Link>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-md text-center hover:shadow-lg transition duration-300">
                            <h3 className="text-xl font-bold mb-4">Shuttlecocks</h3>
                            <Link to="/products?category=shuttlecocks" className="text-red-500 font-semibold hover:underline">View Collection</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
