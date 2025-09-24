import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import axiosInstance from '../api/axiosInstance';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [authToken, setAuthToken] = useState(() => localStorage.getItem('authToken'));
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (authToken) {
            try {
                // Розшифровуємо токен, щоб отримати дані користувача
                const decodedToken = jwtDecode(authToken);
                // Перевіряємо, чи не закінчився термін дії токена
                if (decodedToken.exp * 1000 > Date.now()) {
                    setUser({ email: decodedToken.email });
                } else {
                    // Якщо токен прострочений, видаляємо його
                    logout();
                }
            } catch (error) {
                console.error("Invalid token:", error);
                logout();
            }
        }
    }, [authToken]);

    const login = async (email, password) => {
        try {
            const response = await axiosInstance.post('/auth/login', { email, password });
            const { token } = response.data;

            localStorage.setItem('authToken', token);
            setAuthToken(token);
            return true; // Успіх
        } catch (error) {
            console.error('Login failed:', error);
            // Прокидаємо помилку далі, щоб компонент логіну міг її обробити
            throw error; 
        }
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        setAuthToken(null);
        setUser(null);
    };

    const value = { authToken, user, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};