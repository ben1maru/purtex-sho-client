import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
// 1. Імпортуємо нашу API функцію
import { submitContactForm } from '../../api/contactApi'; 
import './ContactPage.css';

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    
    // ---- Нові стани для обробки відправки ----
    const [status, setStatus] = useState({
        loading: false,
        error: null,
        success: false,
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Перевіряємо, чи всі поля заповнені
        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ loading: false, success: false, error: 'Všechna pole jsou povinná.' }); // Всі поля є обов'язковими.
            return;
        }

        setStatus({ loading: true, error: null, success: false });

        try {
            // 2. Викликаємо функцію з api/contactApi.js
            await submitContactForm(formData);

            // Якщо запит успішний
            setStatus({ loading: false, success: true, error: null });
            setFormData({ name: '', email: '', message: '' }); // Очищуємо форму
            
        } catch (err) {
            // Якщо сервер повернув помилку
            setStatus({ loading: false, success: false, error: 'Zprávu se nepodařilo odeslat. Zkuste to prosím později.' }); // Не вдалося відправити повідомлення.
            console.error('Failed to submit contact form:', err);
        }
    };

    return (
        <div className="contact-page-container">
            <div className="container">
                <motion.h1 
                    className="page-title" 
                    initial={{ opacity: 0, y: -20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.5 }}
                >
                    Kontaktujte nás
                </motion.h1>
                <p className="page-subtitle">Máte dotaz nebo přání? Jsme tu pro vás.</p>

                <div className="contact-layout">
                    <div className="contact-info">
                        <h3>Spojte se s námi</h3>
                        <ul>
                            <li><FaMapMarkerAlt /> <span>Zborovská 2707, 787 01 Šumperk</span></li>
                            <li><FaPhone /> <span>+420 583 213 218</span></li>
                            <li><FaEnvelope /> <span>info@purtex.cz</span></li>
                        </ul>
                        <div className="map-container">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2594.391781297184!2d16.963489677045054!3d49.96784012586828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47121b6d0d540345%3A0x6335191b292376b3!2sPurtex%2C%20s.r.o.!5e0!3m2!1sen!2sua!4v1700000000000!5m2!1sen!2sua" 
                                width="100%" 
                                height="300" 
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Purtex Location Map"
                            ></iframe>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <h3>Napište nám</h3>
                        <div className="form-group">
                            <label htmlFor="name">Vaše jméno</label>
                            <input type="text" id="name" name="name" value={formData.name} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Váš e-mail</label>
                            <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Vaše zpráva</label>
                            <textarea id="message" name="message" rows="6" value={formData.message} onChange={handleInputChange} required></textarea>
                        </div>
                        
                        {/* 3. Блок для відображення повідомлень */}
                        <div className="form-status-messages">
                            {status.error && <p className="status-message error">{status.error}</p>}
                            {status.success && <p className="status-message success">Děkujeme! Vaše zpráva byla úspěšně odeslána.</p>}
                        </div>

                        <button type="submit" className="submit-contact-btn" disabled={status.loading}>
                            {status.loading ? 'Odesílání...' : 'Odeslat zprávu'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;