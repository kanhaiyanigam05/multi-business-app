// ─── Business Auth — Public API ───────────────────────────────────────────────
export { default as useBusinessAuthStore }  from './store'
export { default as useBusinessAuth }       from './useAuth'
export { default as BusinessAuthProvider }  from './AuthProvider'
export { RequireBusiness, RequireBusinessGuest, RequireBusinessPermission } from './Guards'

// ─── React Native: inject SecureStore adapter ─────────────────────────────────
// import * as SecureStore from 'expo-secure-store'
// import { useBusinessAuthStore } from '@your-org/core/auth/business'
//
// useBusinessAuthStore.setTokenAdapter({
//   get:   ()    => SecureStore.getItemAsync('business_auth_token'),
//   set:   (val) => SecureStore.setItemAsync('business_auth_token', val),
//   clear: ()    => SecureStore.deleteItemAsync('business_auth_token'),
// })