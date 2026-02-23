// ─── Customer Auth — Public API ───────────────────────────────────────────────
// Import everything customer-auth related from this single path:
//   import { useCustomerAuth, RequireCustomer, CustomerAuthProvider } from '@your-org/core/auth/customer'

export { default as useAuthStore }   from './store'
export { default as useAuth }        from './useAuth'
export { default as AuthProvider }   from './AuthProvider'
export { Require, RequireGuest, RequirePermission } from './Guards'

// ─── React Native: inject SecureStore adapter ─────────────────────────────────
// Call once at the top of apps/mobile/App.js before any component renders:
//
// import * as SecureStore from 'expo-secure-store'
// import { useCustomerAuthStore } from '@your-org/core/auth/customer'
//
// useCustomerAuthStore.setTokenAdapter({
//   get:   ()    => SecureStore.getItemAsync('customer_auth_token'),
//   set:   (val) => SecureStore.setItemAsync('customer_auth_token', val),
//   clear: ()    => SecureStore.deleteItemAsync('customer_auth_token'),
// })