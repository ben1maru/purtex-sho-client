import axiosInstance from './axiosInstance';

export const submitContactForm = (formData) => {
    return axiosInstance.post('/contact', formData);
};
export const fetchMessages = () => axiosInstance.get('/contact');