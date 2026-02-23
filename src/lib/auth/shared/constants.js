// ─── Auth Domain Identifiers ──────────────────────────────────────────────────
import {apiClient1} from "@/lib/api-client";

export const AUTH_DOMAINS = {
    CUSTOMER: 'customer',
    BUSINESS: 'business',
    ADMIN:    'admin',
}

// ─── Token Storage Keys (one per domain, never shared) ────────────────────────
export const TOKEN_KEYS = {
    [AUTH_DOMAINS.CUSTOMER]: 'customer_auth_token',
    [AUTH_DOMAINS.BUSINESS]: 'business_auth_token',
    [AUTH_DOMAINS.ADMIN]:    'admin_auth_token',
}

// ─── Zustand Persist Store Names (one per domain, never shared) ───────────────
export const STORE_NAMES = {
    [AUTH_DOMAINS.CUSTOMER]: 'customer-auth',
    [AUTH_DOMAINS.BUSINESS]: 'business-auth',
    [AUTH_DOMAINS.ADMIN]:    'admin-auth',
}

// ─── Utilities ────────────────────────────────────────────────────────────────

// Flatten Laravel 422 { field: ['msg1', 'msg2'] } → { field: 'msg1' }
export const flattenErrors = (errors = {}) =>
    Object.fromEntries(
        Object.entries(errors).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v])
    )

// Fetch CSRF cookie — call before login/register on web (Sanctum SPA)

export const fetchCsrfCookie = async (route = '/sanctum/csrf-cookie') => {
    try {
        await apiClient1.get(route)
    } catch {
        // Non-blocking — mobile / token-based flows don't need this
    }
}