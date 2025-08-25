import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { mockProducts } from '../../data/products';
import { FaPlus, FaMinus } from 'react-icons/fa';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
    const { productId } = useParams();
    const { addToCart } = useContext(CartContext);
    
    const product = mockProducts.find(p => p.id === parseInt(productId));

    const [quantity, setQuantity] = useState(1);
    const [mainImage, setMainImage] = useState('');
    const [selectedCover, setSelectedCover] = useState('');
    const [selectedSize, setSelectedSize] = useState('');

    useEffect(() => {
        if (product) {
            setMainImage(product.images[0]);
            setSelectedCover(product.options.covers[0]);
            setSelectedSize(product.options.sizes[0]);
        }
    }, [product]);

    const handleQuantityChange = (amount) => {
        setQuantity(prev => Math.max(1, prev + amount));
    };

    if (!product) {
        return (
            <div className="pdp-container">
                <div className="container text-center">
                    <h2>Produkt nenalezen</h2>
                    <Link to="/products" className="cta-button">Zpět na produkty</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pdp-container">
            <div className="container">
                <div className="breadcrumbs">
                    <Link to="/">Domů</Link> » <Link to="/products">Matrace</Link> » <span>{product.name}</span>
                </div>
                <div className="pdp-layout">
                    {/* Ліва колонка: Галерея */}
                    <div className="pdp-gallery">
                        <div className="thumbnail-list">
                            {product.images.map((img, index) => (
                                <div 
                                    key={index} 
                                    className={`thumbnail-item ${mainImage === img ? 'active' : ''}`}
                                    onClick={() => setMainImage(img)}
                                >
                                    <img src={img} alt={`${product.name} thumbnail ${index + 1}`} />
                                </div>
                            ))}
                        </div>
                        <div className="main-image-wrapper">
                            {product.price > 2000 && <span className="shipping-tag">Doprava zdarma</span>}
                            <img src={mainImage} alt={product.name} className="main-image"/>
                        </div>
                    </div>

                    {/* Права колонка: Інформація */}
                    <div className="pdp-info">
                        <h1>{product.name}</h1>
                        <p className="pdp-subtitle">{product.subtitle}</p>

                        <div className="pdp-actions-card">
                            <p className="product-code">Kód: {product.code}</p>
                            <p className="pdp-price">{product.price.toLocaleString()} Kč</p>
                            <p className="price-vat">S DPH</p>

                            <div className="pdp-quantity-selector">
                                <label>Množství</label>
                                <div className="selector-wrapper">
                                    <button onClick={() => handleQuantityChange(-1)}><FaMinus /></button>
                                    <span>{quantity}</span>
                                    <button onClick={() => handleQuantityChange(1)}><FaPlus /></button>
                                </div>
                            </div>
                            
                            <button className="pdp-add-to-cart-btn" onClick={() => addToCart(product, quantity)}>
                                Do košíku
                            </button>

                            <p className="delivery-info">{product.deliveryTime}</p>
                        </div>

                        <div className="pdp-options-selectors">
                            <div className="option-group">
                                <label>Výběr potahu</label>
                                <select className="select-dropdown" value={selectedCover} onChange={(e) => setSelectedCover(e.target.value)}>
                                    {product.options.covers.map(cover => <option key={cover} value={cover}>{cover}</option>)}
                                </select>
                            </div>
                            <div className="option-group">
                                <label>Rozměr</label>
                                <select className="select-dropdown" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                                    {product.options.sizes.map(size => <option key={size} value={size}>{size}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;