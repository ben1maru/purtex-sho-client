import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    // Отримуємо функцію addToCart з глобального контексту
    const { addToCart } = useContext(CartContext);

    return (
        <div className="product-card">
            {product.tag && <div className={`product-tag ${product.tag.toLowerCase()}`}>{product.tag}</div>}
            
            {/* Посилання веде на сторінку товару з його ID */}
            <Link to={`/products/${product.id}`} className="product-image-link">
                <img src={product.imageUrl} alt={product.name} />
            </Link>
            
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price.toLocaleString()} Kč</p>
                {/* 
                  При кліку додаємо в кошик 1 одиницю товару.
                  Функція addToCart тепер приймає два аргументи: товар і кількість.
                */}
                <button className="add-to-cart-btn" onClick={() => addToCart(product, 1)}>
                    Do košíku
                </button>
            </div>
        </div>
    );
};

export default ProductCard;