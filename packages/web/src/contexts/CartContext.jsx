/**
 * Cart Context
 * Manages shopping cart state with localStorage persistence and API sync
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);

const CART_STORAGE_KEY = 'healthcare_cart';

export function CartProvider({ children }) {
    const [items, setItems] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    // Load cart from localStorage on mount
    useEffect(() => {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY);
            if (savedCart) {
                setItems(JSON.parse(savedCart));
            }
        } catch (error) {
            console.error('Failed to load cart from localStorage:', error);
        }
    }, []);

    // Save cart to localStorage when items change
    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
            console.error('Failed to save cart to localStorage:', error);
        }
    }, [items]);

    // Add item to cart
    const addToCart = useCallback((product, quantity = 1) => {
        setItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === product.id);

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            }

            return [...prevItems, { ...product, quantity }];
        });
    }, []);

    // Remove item from cart
    const removeFromCart = useCallback((productId) => {
        setItems(prevItems => prevItems.filter(item => item.id !== productId));
    }, []);

    // Update item quantity
    const updateQuantity = useCallback((productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setItems(prevItems =>
            prevItems.map(item =>
                item.id === productId ? { ...item, quantity } : item
            )
        );
    }, [removeFromCart]);

    // Clear entire cart
    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    // Calculate totals
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = items.length > 0 ? 10000 : 0;
    const serviceFee = items.length > 0 ? 2000 : 0;
    const total = subtotal + deliveryFee + serviceFee;

    // Checkout - create order in database
    const checkout = useCallback(async (pharmacyId, userId) => {
        if (!userId) {
            throw new Error('User not logged in');
        }

        if (items.length === 0) {
            throw new Error('Cart is empty');
        }

        setIsLoading(true);

        try {
            // Create order via API
            const response = await fetch('http://localhost:3001/api/pharmacy/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include', // Include cookies for auth
                body: JSON.stringify({
                    userId,
                    pharmacyId,
                    items: items.map(item => ({
                        medicineId: item.id,
                        quantity: item.quantity,
                        price: item.price,
                    })),
                    subtotal,
                    deliveryFee,
                    serviceFee,
                    total,
                }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || 'Failed to create order');
            }

            const order = await response.json();

            // Clear cart after successful order
            clearCart();

            return order;
        } finally {
            setIsLoading(false);
        }
    }, [items, subtotal, deliveryFee, serviceFee, total, clearCart]);

    const value = {
        items,
        itemCount,
        subtotal,
        deliveryFee,
        serviceFee,
        total,
        isLoading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        checkout,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}

export default CartContext;
