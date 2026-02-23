import apiClient from "@/lib/api-client";
import AUTH_ROUTES from './routes'
import {createAuthStore} from "@/lib/auth/shared/createAuthStore";
import {AUTH_DOMAINS, fetchCsrfCookie} from "@/lib/auth/shared/constants";

// ─── Customer Auth Store ──────────────────────────────────────────────────────
// All customer-specific API calls and auth logic are defined here.
// Token key  : 'customer_auth_token'
// Store name : 'customer-auth'

const useAuthStore = createAuthStore(AUTH_DOMAINS.CUSTOMER, ({ set, get, tokenStorage }) => ({

    // ── Bootstrap: validate persisted token on app start ──────────────────────
    initialize: async () => {
        const token = await tokenStorage.get()

        if (!token) {
            set({ isInitialized: true })
            return
        }

        try {
            const { data } = await apiClient.get(AUTH_ROUTES.me, {
                headers: { Authorization: `Bearer ${token}` },
            })
            set({
                user:            data.data,
                token,
                permissions:     data.data.permissions ?? [],
                isAuthenticated: true,
                isInitialized:   true,
            })
        } catch {
            await tokenStorage.clear()
            set({ isInitialized: true })
        }
    },

    // ── Login ──────────────────────────────────────────────────────────────────
    login: async (credentials) => {
        await fetchCsrfCookie(AUTH_ROUTES.csrfCookie)

        const { data } = await apiClient.post(AUTH_ROUTES.login, credentials)
        const { user, token, permissions = [] } = data.data ?? data

        await tokenStorage.set(token)
        set({ user, token, permissions, isAuthenticated: true })

        return { user, token }
    },

    // ── Register ───────────────────────────────────────────────────────────────
    register: async (payload) => {
        await fetchCsrfCookie(AUTH_ROUTES.csrfCookie)

        const { data } = await apiClient.post(AUTH_ROUTES.register, {
            name:                  payload.name,
            email:                 payload.email,
            password:              payload.password,
            password_confirmation: payload.password_confirmation,
            phone:                 payload.phone ?? null,
        })

        const { user, token, permissions = [] } = data.data ?? data

        await tokenStorage.set(token)
        set({ user, token, permissions, isAuthenticated: true })

        return { user, token }
    },

    // ── Logout ─────────────────────────────────────────────────────────────────
    logout: async () => {
        try {
            await apiClient.post(AUTH_ROUTES.logout)
        } catch {
            // Always clean up locally even if API fails
        } finally {
            await tokenStorage.clear()
            set({ user: null, token: null, permissions: [], isAuthenticated: false })
        }
    },

    // ── Refresh user profile ───────────────────────────────────────────────────
    refreshUser: async () => {
        const { data } = await apiClient.get(AUTH_ROUTES.me)
        set({ user: data.data, permissions: data.data.permissions ?? [] })
        return data.data
    },

    // ── Forgot Password ────────────────────────────────────────────────────────
    forgotPassword: async (email) => {
        const { data } = await apiClient.post(AUTH_ROUTES.forgotPassword, { email })
        return data
    },

    // ── Reset Password ─────────────────────────────────────────────────────────
    resetPassword: async (payload) => {
        // payload: { token, email, password, password_confirmation }
        const { data } = await apiClient.post(AUTH_ROUTES.resetPassword, payload)
        return data
    },

    // ── Email Verification ─────────────────────────────────────────────────────
    verifyEmail: async (id, hash, queryString) => {
        const { data } = await apiClient.get(
            `${AUTH_ROUTES.verifyEmail}/${id}/${hash}${queryString}`
        )
        return data
    },

    resendVerification: async () => {
        const { data } = await apiClient.post(AUTH_ROUTES.resendVerify)
        return data
    },

    // ── Permission helper ──────────────────────────────────────────────────────
    can: (permission) => {
        const perms = get().permissions
        return Array.isArray(permission)
            ? permission.some((p) => perms.includes(p))
            : perms.includes(permission)
    },

    // ── Force logout on 401 ───────────────────────────────────────────────────
    forceLogout: async () => {
        await tokenStorage.clear()
        set({ user: null, token: null, permissions: [], isAuthenticated: false })
    },
}))

export default useAuthStore