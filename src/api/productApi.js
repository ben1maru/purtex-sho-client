import axiosInstance from './axiosInstance';

export const fetchProducts = () => {
    return axiosInstance.get('/products');
};

export const fetchProductById = (id) => {
    return axiosInstance.get(`/products/${id}`);
};

// Функції для адмін-панелі
export const createProduct = (productData) => {
    return axiosInstance.post('/products', productData);
};

export const updateProduct = (id, productData) => {
    return axiosInstance.put(`/products/${id}`, productData);
};
export const fetchProductOptions = () => {
    return axiosInstance.get('/products/options');
};
export const deleteProduct = (id) => {
    return axiosInstance.delete(`/products/${id}`);
};
export const fetchProductsAndFilters = (filters = {}) => {
    // Створюємо параметри запиту
    const params = new URLSearchParams();

    if (filters.price) {
        params.append('price', filters.price);
    }
    if (filters.sizes && filters.sizes.length > 0) {
        params.append('sizes', filters.sizes.join(','));
    }
    if (filters.covers && filters.covers.length > 0) {
        params.append('covers', filters.covers.join(','));
    }
    
    // Робимо запит, додаючи параметри: /products?price=10000&sizes=size1,size2
    return axiosInstance.get('/products', { params });
};