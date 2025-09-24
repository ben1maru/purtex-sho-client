import axiosInstance from './axiosInstance';

export const createOrder = (orderData) => {
    return axiosInstance.post('/orders', orderData);
};
export const fetchOrders = () => axiosInstance.get('/orders');
export const updateOrderStatus = (id, status) => axiosInstance.patch(`/orders/${id}/status`, { status });