import axios from 'axios'

const URL = process.env.NEXT_PUBLIC_API_URL;
const URL1 = process.env.NEXT_PUBLIC_URL;

let _tokenAdapter = {
    get: () => (typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null),
    set: (val) => (typeof window !== 'undefined' ? localStorage.setItem('auth_token', val) : null),
    clear: () => (typeof window !== 'undefined' ? localStorage.removeItem('auth_token') : null),
}

export const setTokenAdapter = (adapter) => {
    _tokenAdapter = adapter
}

export const tokenStorage = {
    get: () => _tokenAdapter.get(),
    set: (val) => _tokenAdapter.set(val),
    clear: () => _tokenAdapter.clear(),
}

// ─── Logout handler (injectable) ─────────────────────────────────────────────
// Avoids circular dependency between apiClient ↔ authStore
let _onUnauthenticated = null

/**
 * Register a callback to fire when a 401 is received (e.g. clear auth store).
 *
 * @example
 * import { onUnauthenticated } from '@your-org/api-client'
 * onUnauthenticated(() => useAuthStore.getState().logout())
 */
export const onUnauthenticated = (callback) => {
    _onUnauthenticated = callback
}

// ─── Create Axios Instance ────────────────────────────────────────────────────
const apiClient = axios.create({
    baseURL: URL,
    timeout: 15000, // 15s — adjust per your infra
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest', // tells Laravel it's an AJAX request
    },
    withCredentials: true, // required for Sanctum SPA (cookie-based) on web
})
export const apiClient1 = axios.create({
    baseURL: URL1,
    timeout: 15000, // 15s — adjust per your infra
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest', // tells Laravel it's an AJAX request
    },
    withCredentials: true, // required for Sanctum SPA (cookie-based) on web
})

// ─── Request Interceptor ──────────────────────────────────────────────────────
apiClient.interceptors.request.use(
    async (config) => {
        // Attach Bearer token if available (Sanctum token-based / mobile)
        const token = await tokenStorage.get()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        // For multipart/form-data (file uploads), let Axios set Content-Type
        // automatically so the correct boundary is included
        if (config.data instanceof FormData) {
            delete config.headers['Content-Type']
        }

        return config
    },
    (error) => Promise.reject(error)
)

// ─── Response Interceptor ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
    // ── Success ──
    (response) => response,

    // ── Error ──
    async (error) => {
        const status = error.response?.status

        switch (status) {
            // 401 Unauthenticated — token expired or missing
            case 401:
                await tokenStorage.clear()
                if (_onUnauthenticated) _onUnauthenticated()
                break

            // 403 Forbidden — authenticated but not authorized
            case 403:
                console.warn('[apiClient] 403 Forbidden:', error.config?.url)
                break

            // 419 CSRF token mismatches (Laravel Sanctum SPA)
            case 419:
                console.warn('[apiClient] 419 CSRF mismatch — refreshing CSRF cookie...')
                try {
                    await axios.get(
                        `${URL}/sanctum/csrf-cookie`,
                        { withCredentials: true }
                    )
                    // Retry the original request at once after refreshing CSRF
                    return apiClient.request(error.config)
                } catch {
                    console.error('[apiClient] CSRF refresh failed')
                }
                break

            // 429 Too Many Requests — rate limited by Laravel
            case 429:
                console.warn('[apiClient] 429 Rate limited:', error.config?.url)
                break

            // 500+ Server errors
            default:
                if (status >= 500) {
                    console.error('[apiClient] Server error:', status, error.config?.url)
                }
                break
        }

        return Promise.reject(error)
    }
)

export default apiClient