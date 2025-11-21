import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const cartItemCount = cart.items ? cart.items.reduce((acc, item) => acc + item.quantity, 0) : 0;

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="bg-white shadow-md py-4 sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold text-red-500">BadmintonPro</Link>
                    
                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex gap-6">
                        <Link to="/" className="hover:text-red-500 font-medium">Home</Link>
                        <Link to="/products" className="hover:text-red-500 font-medium">Shop</Link>
                        {user && user.is_staff && <Link to="/admin" className="hover:text-red-500 font-medium">Admin</Link>}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/cart" className="relative text-xl hover:text-red-500">
                            <FaShoppingCart />
                            {cartItemCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">{cartItemCount}</span>}
                        </Link>
                        {user ? (
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium">Hello, {user.first_name || user.username}</span>
                                <Link to="/orders" className="hover:text-red-500 font-medium">Orders</Link>
                                <button onClick={logout} className="hover:text-red-500 font-medium">Logout</button>
                            </div>
                        ) : (
                            <div className="flex gap-4">
                                <Link to="/login" className="hover:text-red-500 font-medium">Login</Link>
                                <Link to="/register" className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">Register</Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <Link to="/cart" className="relative text-xl hover:text-red-500 mr-2">
                            <FaShoppingCart />
                            {cartItemCount > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1.5">{cartItemCount}</span>}
                        </Link>
                        <button onClick={toggleMenu} className="text-2xl focus:outline-none">
                            {isMenuOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {isMenuOpen && (
                    <div className="md:hidden mt-4 pb-4 border-t border-gray-100">
                        <nav className="flex flex-col gap-4 mt-4">
                            <Link to="/" className="hover:text-red-500 font-medium" onClick={toggleMenu}>Home</Link>
                            <Link to="/products" className="hover:text-red-500 font-medium" onClick={toggleMenu}>Shop</Link>
                            {user && user.is_staff && <Link to="/admin" className="hover:text-red-500 font-medium" onClick={toggleMenu}>Admin</Link>}
                            
                            <div className="border-t border-gray-100 pt-4 flex flex-col gap-4">
                                {user ? (
                                    <>
                                        <span className="text-sm font-medium text-gray-500">Signed in as {user.first_name || user.username}</span>
                                        <Link to="/orders" className="hover:text-red-500 font-medium" onClick={toggleMenu}>My Orders</Link>
                                        <button onClick={() => { logout(); toggleMenu(); }} className="text-left hover:text-red-500 font-medium">Logout</button>
                                    </>
                                ) : (
                                    <>
                                        <Link to="/login" className="hover:text-red-500 font-medium" onClick={toggleMenu}>Login</Link>
                                        <Link to="/register" className="text-red-500 font-medium" onClick={toggleMenu}>Register</Link>
                                    </>
                                )}
                            </div>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
