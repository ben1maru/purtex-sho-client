import React, { useState, useContext } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes, FaShoppingCart } from 'react-icons/fa';
import { CartContext } from '../../context/CartContext';

// 1. Імпортуємо зображення логотипу
import logoImage from '../../assets/logo.png'; 

import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { cartItems } = useContext(CartContext);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className="site-header">
            <div className="container header-container">
                {/* 2. Замінюємо текстовий логотип на зображення */}
                <NavLink to="/" className="logo" onClick={closeMenu}>
                    <img src={logoImage} alt="Purtex Logo" />
                </NavLink>

                <div className="nav-wrapper">
                    <nav className={isMenuOpen ? 'main-nav active' : 'main-nav'}>
                        <NavLink to="/" onClick={closeMenu}>Domů</NavLink>
                        <NavLink to="/products" onClick={closeMenu}>Matrace</NavLink>
                        <NavLink to="/about" onClick={closeMenu}>O nás</NavLink>
                        <NavLink to="/contact" onClick={closeMenu}>Kontakt</NavLink>
                    </nav>

                    <div className="header-actions">
                        <Link to="/cart" className="cart-icon" aria-label="Nákupní košík">
                            <FaShoppingCart />
                            {cartItemCount > 0 && (
                                <span className="cart-badge">{cartItemCount}</span>
                            )}
                        </Link>
                    </div>

                    <div className="menu-toggle" onClick={toggleMenu}>
                        {isMenuOpen ? <FaTimes /> : <FaBars />}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;