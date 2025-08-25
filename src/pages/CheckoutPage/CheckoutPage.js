import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { cartItems, clearCart } = useContext(CartContext);
    const navigate = useNavigate(); // Для перенаправлення після замовлення

    // Стан для даних форми
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        paymentMethod: 'card', // 'card' або 'cash'
    });

    // Стан для помилок валідації
    const [errors, setErrors] = useState({});

    // Розрахунок загальної вартості
    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    // Функція для оновлення стану форми при вводі даних
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value,
        }));
    };

    // Валідація форми
    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Jméno je povinné.';
        if (!formData.email.trim()) {
            newErrors.email = 'E-mail je povinný.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'E-mailová adresa je neplatná.';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Telefonní číslo je povinné.';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Функція для обробки відправки форми
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            // ----- ІМІТАЦІЯ ВІДПРАВКИ НА БЕКЕНД -----
            console.log('Order Submitted:', {
                customer: formData,
                items: cartItems,
                total: totalPrice,
            });
            // -----------------------------------------
            
            alert('Děkujeme za vaši objednávku! Byla úspěšně odeslána.');
            clearCart(); // Очищуємо кошик
            navigate('/'); // Перенаправляємо на головну сторінку
        }
    };

    return (
        <div className="checkout-page-container">
            <div className="container">
                <h1 className="page-title">Dokončení objednávky</h1>

                <div className="checkout-layout">
                    {/* Ліва колонка: Форма */}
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
                        
                        <button type="submit" className="submit-order-btn">Odeslat objednávku</button>
                    </form>

                    {/* Права колонка: Підсумок замовлення */}
                    <div className="order-summary">
                        <h2>Souhrn objednávky</h2>
                        <div className="summary-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="summary-item">
                                    <span>{item.name} (x{item.quantity})</span>
                                    <strong>{(item.price * item.quantity).toLocaleString()} Kč</strong>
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