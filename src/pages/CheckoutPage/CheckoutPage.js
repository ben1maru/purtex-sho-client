import React from 'react';
import { useState, useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import { createOrder } from '../../api/orderApi';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '', address: '', city: '', zip: '', country: 'Česká republika', paymentMethod: 'card',
    });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState({ loading: false, error: null });

    const totalPrice = cartItems.reduce((total, item) => total + parseFloat(item.price) * item.quantity, 0);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({ ...prevData, [name]: value }));
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Jméno je povinné.';
        if (!formData.email.trim()) {
            newErrors.email = 'E-mail je povinný.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'E-mailová adresa je neplatná.';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Telefonní číslo je povinné.';
        if (!formData.address.trim()) newErrors.address = 'Adresa je povinná.';
        if (!formData.city.trim()) newErrors.city = 'Město je povinné.';
        if (!formData.zip.trim()) newErrors.zip = 'PSČ je povinné.';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            setStatus({ loading: true, error: null });
            const orderData = {
                customer: { name: formData.name, email: formData.email, phone: formData.phone },
                shipping: { address: formData.address, city: formData.city, zip: formData.zip, country: formData.country },
                items: cartItems.map(item => ({
                    id: item.id,
                    quantity: item.quantity,
                    price: item.price,
                    name: item.name,
                    selected_size_name: item.size,
                    selected_cover_name: item.cover,
                })),
                totalAmount: totalPrice,
                paymentMethod: formData.paymentMethod,
            };

            try {
                await createOrder(orderData);
                alert('Děkujeme za vaši objednávku! Potvrzení bylo odesláno na váš e-mail.');
                clearCart();
                navigate('/');
            } catch (err) {
                setStatus({ loading: false, error: 'Nepodařilo se odeslat objednávku. Zkuste to prosím znovu.' });
            }
        }
    };
    
    if (cartItems.length === 0 && !status.loading) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="checkout-page-container">
            <div className="container">
                <h1 className="page-title">Dokončení objednávky</h1>
                <div className="checkout-layout">
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <h2>Kontaktní údaje</h2>
                        <div className="form-group">
                            <label htmlFor="name">Jméno a příjmení</label>
                            <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} />
                            {errors.name && <span className="error-text">{errors.name}</span>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">E-mail</label>
                            <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} />
                            {errors.email && <span className="error-text">{errors.email}</span>}
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">Telefon</label>
                            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} />
                            {errors.phone && <span className="error-text">{errors.phone}</span>}
                        </div>
                        
                        <h2>Doručovací adresa</h2>
                        <div className="form-group">
                            <label htmlFor="address">Ulice a číslo popisné</label>
                            <input type="text" id="address" name="address" value={formData.address} onChange={handleInputChange} />
                            {errors.address && <span className="error-text">{errors.address}</span>}
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="city">Město</label>
                                <input type="text" id="city" name="city" value={formData.city} onChange={handleInputChange} />
                                {errors.city && <span className="error-text">{errors.city}</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="zip">PSČ</label>
                                <input type="text" id="zip" name="zip" value={formData.zip} onChange={handleInputChange} />
                                {errors.zip && <span className="error-text">{errors.zip}</span>}
                            </div>
                        </div>

                        <h2>Způsob platby</h2>
                        <div className="payment-options">
                            <label>
                                <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === 'card'} onChange={handleInputChange} />
                                Platba kartou online
                            </label>
                            <label>
                                <input type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === 'cash'} onChange={handleInputChange} />
                                Hotově při převzetí
                            </label>
                        </div>

                        <div className="form-status-messages">
                            {status.error && <p className="status-message error">{status.error}</p>}
                        </div>
                        
                        <button type="submit" className="submit-order-btn" disabled={status.loading}>
                            {status.loading ? 'Odesílání objednávky...' : 'Odeslat objednávku'}
                        </button>
                    </form>
                    
                    <div className="order-summary">
                        <h2>Souhrn objednávky</h2>
                        <div className="summary-items">
                            {cartItems.map(item => (
                                <div key={item.cartId} className="summary-item">
                                    <span>{item.name} (x{item.quantity})<br/>
                                        <small>{item.size} / {item.cover}</small>
                                    </span>
                                    <strong>{(parseFloat(item.price) * item.quantity).toLocaleString()} Kč</strong>
                                </div>
                            ))}
                        </div>
                        <div className="summary-total">
                            <span>Celkem</span>
                            <strong>{totalPrice.toLocaleString()} Kč</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;