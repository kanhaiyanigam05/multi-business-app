"use client";
import { useEffect } from 'react'

/**
 * Pure factory — creates route guard components for a domain store.
 * No domain-specific logic here.
 *
 * @param {Function} useStore - Zustand store from domain's store.js
 */
export const createAuthGuards = (useStore) => {

    // ── RequireAuth ──────────────────────────────────────────────────────────
    const RequireAuth = ({
                             children,
                             redirectTo = '/login',
                             onRedirect = null,    // React Native: () => navigation.replace('Login')
                             fallback   = null,
                         }) => {
        const { isAuthenticated, isInitialized } = useStore()

        useEffect(() => {
            if (!isInitialized) return
            if (!isAuthenticated) {
                if (onRedirect) onRedirect()
                else if (typeof window !== 'undefined') window.location.href = redirectTo
            }
        }, [isAuthenticated, isInitialized])

        if (!isInitialized || !isAuthenticated) return fallback
        return children
    }

    // ── RequireGuest ─────────────────────────────────────────────────────────
    const RequireGuest = ({
                              children,
                              redirectTo = '/dashboard',
                              onRedirect = null,
                          }) => {
        const { isAuthenticated, isInitialized } = useStore()

        useEffect(() => {
            if (!isInitialized) return
            if (isAuthenticated) {
                if (onRedirect) onRedirect()
                else if (typeof window !== 'undefined') window.location.href = redirectTo
            }
        }, [isAuthenticated, isInitialized])

        if (!isInitialized || isAuthenticated) return null
        return children
    }

    // ── RequirePermission ────────────────────────────────────────────────────
    const RequirePermission = ({
                                   children,
                                   permission,
                                   fallback   = null,
                                   redirectTo = null,
                                   onRedirect = null,
                               }) => {
        const { can, isInitialized } = useStore()
        const allowed = can(permission)

        useEffect(() => {
            if (!isInitialized || allowed) return
            if (redirectTo) {
                if (onRedirect) onRedirect()
                else if (typeof window !== 'undefined') window.location.href = redirectTo
            }
        }, [allowed, isInitialized])

        if (!isInitialized) return null
        if (!allowed) return fallback
        return children
    }

    return { RequireAuth, RequireGuest, RequirePermission }
}