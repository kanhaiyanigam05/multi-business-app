import {onUnauthenticated} from "@/lib/api-client";
import {API_PREFIXES, AUTH_DOMAINS} from "@/lib/auth/shared/constants";
import {useCustomerAuthStore} from "@/lib/auth/specific/customer";
import {useBusinessAuthStore} from "@/lib/auth/specific/business";

// ─── Wire 401 Handlers ────────────────────────────────────────────────────────
// Each domain independently handles its own 401 (unauthenticated) response.
// A 401 on the /business/auth/* routes only logs out the business user —
// it never touches customer or admin sessions.
//
// Import this file ONCE at your app root (e.g. _app.js or App.js)
// AFTER all three stores are initialized.
//
// apps/web/pages/_app.js:
//   import '@your-org/core/auth/wireAuthHandlers'

// Map each API prefix to its domain store's forceLogout
const domainMap = [
    { prefix: API_PREFIXES[AUTH_DOMAINS.CUSTOMER], store: useCustomerAuthStore },
    { prefix: API_PREFIXES[AUTH_DOMAINS.BUSINESS], store: useBusinessAuthStore },
]

// Register a single 401 handler that routes to the correct domain store
onUnauthenticated((failedUrl = '') => {
    const matched = domainMap.find(({ prefix }) => failedUrl.includes(prefix))

    if (matched) {
        // Only logout the domain that got the 401
        matched.store.getState().forceLogout()
    } else {
        // Fallback: unknown endpoint — don't touch any session
        console.warn('[auth] 401 on unrecognized route:', failedUrl)
    }
})