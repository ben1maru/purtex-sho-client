import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { authToken } = useContext(AuthContext);
    const location = useLocation();

    if (!authToken) {
        // Перенаправляємо на сторінку логіну, зберігаючи поточну локацію
        // щоб після логіну можна було повернутися назад
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};

export default ProtectedRoute;