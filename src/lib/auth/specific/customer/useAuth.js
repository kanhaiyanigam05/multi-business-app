import { useCallback } from 'react'
import useAuthStore from './store'
import {flattenErrors} from "@/lib/auth/shared/constants";

/**
 * Customer auth hook.
 * Only reads/writes the customer store — never touches business or admin.
 * Includes customer-specific extras: email verification, register with phone, etc.
 */
const useAuth = () => {
    const {
        user,
        token,
        permissions,
        isAuthenticated,
        isInitialized,
        login:              _login,
        register:           _register,
        logout:             _logout,
        refreshUser,
        forgotPassword:     _forgotPassword,
        resetPassword:      _resetPassword,
        verifyEmail:        _verifyEmail,
        resendVerification: _resendVerification,
        can,
    } = useAuthStore()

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

    // ── Forgot Password ────────────────────────────────────────────────────────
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

    // ── Reset Password ─────────────────────────────────────────────────────────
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

    // ── Email Verification (customer-specific) ─────────────────────────────────
    const verifyEmail = useCallback(
        async (id, hash, queryString, { onSuccess, onError } = {}) => {
            try {
                const result = await _verifyEmail(id, hash, queryString)
                if (onSuccess) onSuccess(result)
                return result
            } catch (err) {
                const message = err.response?.data?.message ?? 'Email verification failed.'
                if (onError) onError({ message, raw: err })
                throw err
            }
        },
        [_verifyEmail]
    )

    const resendVerification = useCallback(
        async ({ onSuccess, onError } = {}) => {
            try {
                const result = await _resendVerification()
                if (onSuccess) onSuccess(result)
                return result
            } catch (err) {
                const message = err.response?.data?.message ?? 'Failed to resend verification.'
                if (onError) onError({ message, raw: err })
                throw err
            }
        },
        [_resendVerification]
    )

    return {
        user,
        token,
        permissions,
        isAuthenticated,
        isInitialized,
        login,
        register,
        logout,
        refreshUser,
        forgotPassword,
        resetPassword,
        verifyEmail,           // customer-specific
        resendVerification,    // customer-specific
        can,
    }
}

export default useAuth