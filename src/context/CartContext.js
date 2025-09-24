import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const loadCart = () => {
        try {
            const savedCart = localStorage.getItem('cart');
            return savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            return [];
        }
    };

    const [cartItems, setCartItems] = useState(loadCart);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    // Важливо: ця функція працює з іменами опцій, як і раніше
    const addToCart = (product, quantityToAdd, selectedSize, selectedCover) => {
        setCartItems(prevItems => {
            const cartItemId = `${product.id}-${selectedSize}-${selectedCover}`;
            const existingItem = prevItems.find(item => item.cartId === cartItemId);

            if (existingItem) {
                return prevItems.map(item =>
                    item.cartId === cartItemId
                        ? { ...item, quantity: item.quantity + quantityToAdd }
                        : item
                );
            }
            
            return [
                ...prevItems,
                {
                    ...product,
                    cartId: cartItemId,
                    quantity: quantityToAdd,
                    size: selectedSize,   // Зберігаємо рядок (ім'я)
                    cover: selectedCover, // Зберігаємо рядок (ім'я)
                }
            ];
        });
    };

    const updateQuantity = (cartId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(cartId);
        } else {
            setCartItems(prevItems =>
                prevItems.map(item =>
                    item.cartId === cartId ? { ...item, quantity: newQuantity } : item
                )
            );
        }
    };
    
    const removeFromCart = (cartId) => {
        setCartItems(prevItems => prevItems.filter(item => item.cartId !== cartId));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const value = { cartItems, addToCart, updateQuantity, removeFromCart, clearCart };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};