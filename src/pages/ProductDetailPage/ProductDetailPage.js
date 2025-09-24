import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
// 1. Імпортуємо нашу функцію для API-запиту
import { fetchProductById } from '../../api/productApi';
import { FaPlus, FaMinus } from 'react-icons/fa';
import './ProductDetailPage.css';
const ProductDetailPage = () => {
const { productId } = useParams(); // Отримуємо ID з URL
const { addToCart } = useContext(CartContext);

// ---- Нові стани для роботи з API ----
const [product, setProduct] = useState(null);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState(null);

// ---- Стани для вибору користувача ----
const [quantity, setQuantity] = useState(1);
const [mainImage, setMainImage] = useState('');
const [selectedCover, setSelectedCover] = useState('');
const [selectedSize, setSelectedSize] = useState('');

// ---- Завантаження даних з сервера при завантаженні сторінки або зміні ID ----
useEffect(() => {
    const getProduct = async () => {
        setIsLoading(true);
        setError(null);
        try {
            // Робимо запит до нашого бек-енду
            const response = await fetchProductById(productId);
            const productData = response.data;
            console.log('Fetched product data:', productData); // Лог для перевірки
            
            setProduct(productData);
            
            // Встановлюємо початкові значення для галереї та опцій
            if (productData.images && productData.images.length > 0) {
                setMainImage(productData.images[0]);
            }
            if (productData.covers && productData.covers.length > 0) {
                setSelectedCover(productData.covers[0]);
            }
            if (productData.sizes && productData.sizes.length > 0) {
                setSelectedSize(productData.sizes[0]);
            }

        } catch (err) {
            setError('Produkt se nepodařilo načíst.'); // Не вдалося завантажити продукт.
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };
    
    getProduct();
}, [productId]); // Ефект спрацює кожного разу, коли зміниться productId в URL

const handleQuantityChange = (amount) => {
    setQuantity(prev => Math.max(1, prev + amount));
};

if (isLoading) {
    return <div className="pdp-container"><p className="status-message">Načítání produktu...</p></div>; // Завантаження продукту...
}

if (error) {
    return <div className="pdp-container"><p className="status-message error">{error}</p></div>;
}

if (!product) {
    return (
        <div className="pdp-container">
            <div className="container text-center">
                <h2>Produkt nenalezen</h2>
                <p>Litujeme, ale produkt, který hledáte, neexistuje.</p>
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
                        <p className="product-code">Kód: {product.product_code}</p>
                        <p className="pdp-price">{parseFloat(product.price).toLocaleString()} Kč</p>
                        <p className="price-vat">S DPH</p>

                        <div className="pdp-quantity-selector">
                            <label>Množství</label>
                           <div className="selector-wrapper">
                                    <button onClick={() => handleQuantityChange(-1)}><FaMinus /></button>
                                    <span>{quantity}</span>
                                    <button onClick={() => handleQuantityChange(1)}><FaPlus /></button>
                                </div>
                        </div>
                        
                      <button 
                                className="pdp-add-to-cart-btn" 
                                onClick={() => addToCart(product, quantity, selectedSize, selectedCover)}
                                disabled={!selectedSize || !selectedCover}
                            >
                                Do košíku
                            </button>

                        <p className="delivery-info">{product.delivery_time}</p>
                    </div>

                    <div className="pdp-options-selectors">
                        <div className="option-group">
                            <label>Výběr potahu</label>
                              <select className="select-dropdown" value={selectedCover} onChange={(e) => setSelectedCover(e.target.value)}>
                                    {/* --- ВИПРАВЛЕНА ЛОГІКА --- */}
                                    {product.covers.map(coverName => <option key={coverName} value={coverName}>{coverName}</option>)}
                                </select>
                        </div>
                        <div className="option-group">
                            <label>Rozměr</label>
                           <select className="select-dropdown" value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                                    {/* --- ВИПРАВЛЕНА ЛОГІКА --- */}
                                    {product.sizes.map(sizeName => <option key={sizeName} value={sizeName}>{sizeName}</option>)}
                                </select>
                        </div>
                    </div>
                </div>
            </div>
            {/* Блок з описом з CKEditor */}
            <div className="product-full-description">
                <h2>Popis produktu</h2>
                <div dangerouslySetInnerHTML={{ __html: product.description_html }} />
            </div>
        </div>
    </div>
);
}

export default ProductDetailPage;