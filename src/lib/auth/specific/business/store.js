import apiClient from "@/lib/api-client";
import BUSINESS_ROUTES from './routes'
import {createAuthStore} from "@/lib/auth/shared/createAuthStore";
import {AUTH_DOMAINS, fetchCsrfCookie} from "@/lib/auth/shared/constants";

// ─── Business Auth Store ──────────────────────────────────────────────────────
// All business-specific API calls and auth logic are defined here.
// Token key  : 'business_auth_token'
// Store name : 'business-auth'

const useBusinessAuthStore = createAuthStore(AUTH_DOMAINS.BUSINESS, ({ set, get, tokenStorage }) => ({

    // ── Bootstrap ──────────────────────────────────────────────────────────────
    initialize: async () => {
        const token = await tokenStorage.get()

        if (!token) {
            set({ isInitialized: true })
            return
        }

        try {
            const { data } = await apiClient.get(BUSINESS_ROUTES.me, {
                headers: { Authorization: `Bearer ${token}` },
            })
            // Business profile shape has extra fields — store them alongside user
            set({
                user:            data.data,
                token,
                permissions:     data.data.permissions ?? [],
                activeBranch:    data.data.active_branch ?? null, // business-specific state
                isAuthenticated: true,
                isInitialized:   true,
            })
        } catch {
            await tokenStorage.clear()
            set({ isInitialized: true })
        }
    },

    // ── Business-specific state ────────────────────────────────────────────────
    activeBranch: null,

    // ── Login ──────────────────────────────────────────────────────────────────
    login: async (credentials) => {
        await fetchCsrfCookie(BUSINESS_ROUTES.csrfCookie)

        const { data } = await apiClient.post(BUSINESS_ROUTES.login, credentials)
        const { user, token, permissions = [], active_branch = null } = data.data ?? data

        await tokenStorage.set(token)
        set({ user, token, permissions, activeBranch: active_branch, isAuthenticated: true })

        return { user, token }
    },

    // ── Register (multi-step onboarding — different payload shape) ─────────────
    register: async (payload) => {
        await fetchCsrfCookie(BUSINESS_ROUTES.csrfCookie)

        // Business registration collects business details, not just user credentials
        const { data } = await apiClient.post(BUSINESS_ROUTES.register, {
            owner_name:    payload.owner_name,
            business_name: payload.business_name,
            email:         payload.email,
            phone:         payload.phone,
            password:      payload.password,
            password_confirmation: payload.password_confirmation,
            business_type: payload.business_type,
            address:       payload.address ?? null,
        })

        const { user, token, permissions = [] } = data.data ?? data

        await tokenStorage.set(token)
        set({ user, token, permissions, isAuthenticated: true })

        return { user, token }
    },

    // ── Logout ─────────────────────────────────────────────────────────────────
    logout: async () => {
        try {
            await apiClient.post(BUSINESS_ROUTES.logout)
        } catch {
            // Always clean up locally
        } finally {
            await tokenStorage.clear()
            set({
                user:            null,
                token:           null,
                permissions:     [],
                activeBranch:    null,
                isAuthenticated: false,
            })
        }
    },

    // ── Refresh profile ────────────────────────────────────────────────────────
    refreshUser: async () => {
        const { data } = await apiClient.get(BUSINESS_ROUTES.me)
        set({
            user:         data.data,
            permissions:  data.data.permissions ?? [],
            activeBranch: data.data.active_branch ?? null,
        })
        return data.data
    },

    // ── Forgot / Reset Password ────────────────────────────────────────────────
    forgotPassword: async (email) => {
        const { data } = await apiClient.post(BUSINESS_ROUTES.forgotPassword, { email })
        return data
    },

    resetPassword: async (payload) => {
        const { data } = await apiClient.post(BUSINESS_ROUTES.resetPassword, payload)
        return data
    },

    // ── Switch Branch (business-specific) ─────────────────────────────────────
    switchBranch: async (branchId) => {
        const { data } = await apiClient.post(BUSINESS_ROUTES.switchBranch, {
            branch_id: branchId,
        })
        set({ activeBranch: data.data.branch })
        return data.data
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
        set({
            user:            null,
            token:           null,
            permissions:     [],
            activeBranch:    null,
            isAuthenticated: false,
        })
    },
}))

export default useBusinessAuthStore