import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { CartProvider, useCart } from '../context/CartContext';

const localStorageMock = (() => {
    let store = {};
    return {
        getItem: (key) => store[key] || null,
        setItem: (key, value) => {
            store[key] = value.toString();
        },
        clear: () => {
            store = {};
        },
    };
})();

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
});

describe('CartContext', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('adds item to cart', () => {
        const { result } = renderHook(() => useCart(), {
            wrapper: CartProvider,
        });

        const item = {
            id: 1,
            title: 'Test Product',
            price: 99.99,
            color: 'Black',
            size: 'M',
            quantity: 1,
            image: 'test.jpg',
        };

        act(() => {
            result.current.addToCart(item);
        });

        expect(result.current.cartItems.length).toBe(1);
    });

    it('increases quantity for same item', () => {
        const { result } = renderHook(() => useCart(), {
            wrapper: CartProvider,
        });

        const item = {
            id: 1,
            title: 'Test Product',
            price: 99.99,
            color: 'Black',
            size: 'M',
            quantity: 1,
            image: 'test.jpg',
        };

        act(() => {
            result.current.addToCart(item);
            result.current.addToCart(item);
        });

        expect(result.current.cartItems[0].quantity).toBe(2);
    });

    it('removes items from cart', () => {
        const { result } = renderHook(() => useCart(), {
            wrapper: CartProvider,
        });

        const item = {
            id: 1,
            title: 'Test Product',
            price: 99.99,
            color: 'Black',
            size: 'M',
            quantity: 1,
            image: 'test.jpg',
        };

        act(() => {
            result.current.addToCart(item);
            result.current.removeFromCart(1, 'Black', 'M');
        });

        expect(result.current.cartItems.length).toBe(0);
    });

    it('keeps quantity at minimum 1', () => {
        const { result } = renderHook(() => useCart(), {
            wrapper: CartProvider,
        });

        const item = {
            id: 1,
            title: 'Test Product',
            price: 99.99,
            color: 'Black',
            size: 'M',
            quantity: 2,
            image: 'test.jpg',
        };

        act(() => {
            result.current.addToCart(item);
            result.current.updateQuantity(1, 'Black', 'M', 0);
        });

        expect(result.current.cartItems[0].quantity).toBe(1);
    });
});
