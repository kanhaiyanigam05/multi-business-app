import { useCallback } from 'react'
import useBusinessAuthStore from './store'
import {flattenErrors} from "@/lib/auth/shared/constants";

/**
 * Business auth hook.
 * Only reads/writes the business store — never touches customer or admin.
 * Includes business-specific extras: switchBranch, activeBranch, etc.
 */
const useBusinessAuth = () => {
    const {
        user,
        token,
        permissions,
        activeBranch,
        isAuthenticated,
        isInitialized,
        login:          _login,
        register:       _register,
        logout:         _logout,
        refreshUser,
        forgotPassword: _forgotPassword,
        resetPassword:  _resetPassword,
        switchBranch:   _switchBranch,
        can,
    } = useBusinessAuthStore()

    // ── Login ──────────────────────────────────────────────────────────────────
    const login = useCallback(
        async (credentials, { onSuccess, onError } = {}) => {
            try {
                const result = await _login(credentials)
                if (onSuccess) onSuccess(result)
                return result
            } catch (err) {
                const message          = err.response?.data?.message ?? 'Login failed.'
                const validationErrors = err.response?.status === 422
                    ? flattenErrors(err.response.data.errors) : null
                if (onError) onError({ message, validationErrors, raw: err })
                throw err
            }
        },
        [_login]
    )

    // ── Register ───────────────────────────────────────────────────────────────
    const register = useCallback(
        async (payload, { onSuccess, onError } = {}) => {
            try {
                const result = await _register(payload)
                if (onSuccess) onSuccess(result)
                return result
            } catch (err) {
                const message          = err.response?.data?.message ?? 'Registration failed.'
                const validationErrors = err.response?.status === 422
                    ? flattenErrors(err.response.data.errors) : null
                if (onError) onError({ message, validationErrors, raw: err })
                throw err
            }
        },
        [_register]
    )

    // ── Logout ─────────────────────────────────────────────────────────────────
    const logout = useCallback(
        async ({ onSuccess } = {}) => {
            await _logout()
            if (onSuccess) onSuccess()
        },
        [_logout]
    )

    // ── Forgot / Reset Password ────────────────────────────────────────────────
    const forgotPassword = useCallback(
        async (email, { onSuccess, onError } = {}) => {
            try {
                const result = await _forgotPassword(email)
                if (onSuccess) onSuccess(result)
                return result
            } catch (err) {
                const message = err.response?.data?.message ?? 'Failed to send reset link.'
                if (onError) onError({ message, raw: err })
                throw err
            }
        },
        [_forgotPassword]
    )

    const resetPassword = useCallback(
        async (payload, { onSuccess, onError } = {}) => {
            try {
                const result = await _resetPassword(payload)
                if (onSuccess) onSuccess(result)
                return result
            } catch (err) {
                const message          = err.response?.data?.message ?? 'Password reset failed.'
                const validationErrors = err.response?.status === 422
                    ? flattenErrors(err.response.data.errors) : null
                if (onError) onError({ message, validationErrors, raw: err })
                throw err
            }
        },
        [_resetPassword]
    )

    // ── Switch Branch (business-specific) ─────────────────────────────────────
    const switchBranch = useCallback(
        async (branchId, { onSuccess, onError } = {}) => {
            try {
                const result = await _switchBranch(branchId)
                if (onSuccess) onSuccess(result)
                return result
            } catch (err) {
                const message = err.response?.data?.message ?? 'Failed to switch branch.'
                if (onError) onError({ message, raw: err })
                throw err
            }
        },
        [_switchBranch]
    )

    return {
        user,
        token,
        permissions,
        activeBranch,       // business-specific
        isAuthenticated,
        isInitialized,
        login,
        register,
        logout,
        refreshUser,
        forgotPassword,
        resetPassword,
        switchBranch,       // business-specific
        can,
    }
}

export default useBusinessAuth