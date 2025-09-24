import axios from 'axios';

// Створюємо екземпляр axios з базовими налаштуваннями
const axiosInstance = axios.create({
    // Базовий URL нашого бекенду, який працює на порті 5000
    baseURL: 'https://alexpur-back.onrender.com/api', 
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosInstance;