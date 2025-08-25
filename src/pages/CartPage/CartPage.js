import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { FaTrash, FaPlus, FaMinus } from 'react-icons/fa';
import './CartPage.css';

const CartPage = () => {
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);

    // Розрахунок загальної вартості
    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    // Якщо кошик порожній
    if (cartItems.length === 0) {
        return (
            <div className="cart-page-container">
                <div className="cart-empty container">
                    <h2>Váš nákupní košík je prázdný.</h2>
                    <p>Prohlédněte si naši nabídku a vyberte si něco hezkého.</p>
                    <Link to="/products" className="cta-button">
                        Zpět do obchodu
                    </Link>
                </div>
            </div>
        );
    }

    // Якщо в кошику є товари
    return (
        <div className="cart-page-container">
            <div className="cart-container container">
                <h1 className="page-title">Nákupní košík</h1>

                <div className="cart-items-list">
                    {cartItems.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.imageUrl} alt={item.name} className="cart-item-image" />
                            <div className="cart-item-details">
                                <h3>{item.name}</h3>
                                <p>{item.price.toLocaleString()} Kč</p>
                            </div>
                            <div className="quantity-controls">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><FaMinus /></button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><FaPlus /></button>
                            </div>
                            <div className="cart-item-subtotal">
                                {(item.price * item.quantity).toLocaleString()} Kč
                            </div>
                            <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>
                                <FaTrash />
                            </button>
                        </div>
                    ))}
                </div>

               <div className="cart-summary">
    <button className="clear-cart-btn" onClick={clearCart}>
        Vyprázdnit košík
    </button>
    <div className="total-price">
        <span>Celkem k úhradě:</span>
        <strong>{totalPrice.toLocaleString()} Kč</strong>
    </div>
    <Link to="/checkout" className="checkout-btn">
        Pokračovat v objednávce
    </Link>
</div>
            </div>
        </div>
    );
};

export default CartPage;