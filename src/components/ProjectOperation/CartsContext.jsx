import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        try {
            const raw = localStorage.getItem("cartItems");
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product) => {
        setCartItems(prev => {
            if (prev.find(p => p.id === product.id)) return prev; // avoid duplicates
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.filter(p => p.id !== productId));
    };

    const clearCart = () => setCartItems([]);

    const updateQuantity = (productId, qty) => {
        setCartItems(prev => prev.map(p => p.id === productId ? { ...p, quantity: qty } : p));
    };

    return (
        <CartContext.Provider value={{
            cartItems, addToCart, removeFromCart, clearCart, updateQuantity
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
