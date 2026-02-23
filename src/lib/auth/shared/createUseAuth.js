import { useCallback } from 'react'
import { flattenErrors } from './constants'

/**
 * Creates a useAuth hook bound to a specific domain store.
 * Each domain (customer, business, admin) gets its own hook
 * that only reads/writes its own isolated store.
 *
 * @param {Function} useStore - Zustand store created by createAuthStore()
 */
export const createUseAuth = (useStore) => {
    return function useAuth() {
        const {
            user,
            token,
            permissions,
            isAuthenticated,
            isInitialized,
            login:         _login,
            register:      _register,
            logout:        _logout,
            refreshUser,
            forgotPassword,
            resetPassword,
            can,
        } = useStore()

        // ── Login ────────────────────────────────────────────────────────────────
        const login = useCallback(
            async (credentials, { onSuccess, onError } = {}) => {
                try {
                    const result = await _login(credentials)
                    if (onSuccess) onSuccess(result)
                    return result
                } catch (err) {
                    const message         = err.response?.data?.message ?? 'Login failed.'
                    const validationErrors = err.response?.status === 422
                        ? flattenErrors(err.response.data.errors)
                        : null
                    if (onError) onError({ message, validationErrors, raw: err })
                    throw err
                }
            },
            [_login]
        )

        // ── Register ─────────────────────────────────────────────────────────────
        const register = useCallback(
            async (payload, { onSuccess, onError } = {}) => {
                try {
                    const result = await _register(payload)
                    if (onSuccess) onSuccess(result)
                    return result
                } catch (err) {
                    const message         = err.response?.data?.message ?? 'Registration failed.'
                    const validationErrors = err.response?.status === 422
                        ? flattenErrors(err.response.data.errors)
                        : null
                    if (onError) onError({ message, validationErrors, raw: err })
                    throw err
                }
            },
            [_register]
        )

        // ── Logout ───────────────────────────────────────────────────────────────
        const logout = useCallback(
            async ({ onSuccess } = {}) => {
                await _logout()
                if (onSuccess) onSuccess()
            },
            [_logout]
        )

        return {
            // State
            user,
            token,
            permissions,
            isAuthenticated,
            isInitialized,

            // Actions
            login,
            register,
            logout,
            refreshUser,
            forgotPassword,
            resetPassword,

            // Permission guard — mirrors Laravel Gate syntax
            can, // can('manage-bookings') or can(['edit', 'delete'])
        }
    }
}