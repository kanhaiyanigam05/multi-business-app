import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TOKEN_KEYS, STORE_NAMES } from './constants'

/**
 * Pure factory — creates an isolated Zustand store shell for a domain.
 * Contains NO route logic, NO API calls, NO domain-specific methods.
 * Those all live in each domain's own store.js.
 *
 * @param {string} domain   - AUTH_DOMAINS.CUSTOMER | BUSINESS | ADMIN
 * @param {object} actions  - Domain-specific actions injected by each store.js
 *                            Receives { set, get, tokenStorage } and must return
 *                            an object of store actions.
 */
export const createAuthStore = (domain, actions) => {
    const tokenKey  = TOKEN_KEYS[domain]
    const storeName = STORE_NAMES[domain]

    // ── Platform-aware token storage ─────────────────────────────────────────
    // Default: localStorage (web). Override via setTokenAdapter() for RN.
    let _tokenAdapter = {
        get:   ()    => typeof window !== 'undefined' ? localStorage.getItem(tokenKey) : null,
        set:   (val) => typeof window !== 'undefined' ? localStorage.setItem(tokenKey, val) : null,
        clear: ()    => typeof window !== 'undefined' ? localStorage.removeItem(tokenKey) : null,
    }

    const tokenStorage = {
        get:        ()        => _tokenAdapter.get(),
        set:        (val)     => _tokenAdapter.set(val),
        clear:      ()        => _tokenAdapter.clear(),
        setAdapter: (adapter) => { _tokenAdapter = adapter },
    }

    const useStore = create(
        persist(
            (set, get) => ({
                // ── Base state (shared across all domains) ───────────────────────
                user:            null,
                token:           null,
                permissions:     [],
                isAuthenticated: false,
                isInitialized:   false,

                // ── Inject domain-specific actions ───────────────────────────────
                // Each domain's store.js passes in login, logout, register, etc.
                ...actions({ set, get, tokenStorage }),
            }),
            {
                name: storeName,
                // Never persist the token here — it lives in tokenStorage
                partialize: (state) => ({
                    user:            state.user,
                    permissions:     state.permissions,
                    isAuthenticated: state.isAuthenticated,
                }),
            }
        )
    )

    // Expose a token adapter setter so apps can inject RN SecureStore
    useStore.setTokenAdapter = tokenStorage.setAdapter

    return useStore
}