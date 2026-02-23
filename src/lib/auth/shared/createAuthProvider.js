"use client";
import { useEffect } from 'react';

/**
 * Pure factory — creates an AuthProvider component for a domain store.
 * No domain-specific logic here.
 *
 * @param {Function} useStore - Zustand store from domain's store.js
 */
export const createAuthProvider = (useStore) => {
    return function AuthProvider({ children, loadingFallback = null }) {
        const { initialize, isInitialized } = useStore()

        useEffect(() => {
            initialize()
        }, [initialize])

        // Block render until auth state is resolved — prevents flash of wrong UI
        if (!isInitialized) return loadingFallback

        return children
    }
}