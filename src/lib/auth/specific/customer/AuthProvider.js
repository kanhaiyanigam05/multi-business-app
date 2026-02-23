"use client";
import {createAuthProvider} from "@/lib/auth/shared/createAuthProvider";
import useAuthStore   from './store'

// Customer-specific AuthProvider
// Bootstraps customer auth state from stored token on app mount.
//
// Usage — Next.js (pages/_app.js):
//   import CustomerAuthProvider from '@your-org/core/auth/customer/CustomerAuthProvider'
//   <CustomerAuthProvider loadingFallback={<SplashScreen />}>
//     <Component {...pageProps} />
//   </CustomerAuthProvider>
//
// Usage — React Native (App.js):
//   <CustomerAuthProvider loadingFallback={<SplashScreen />}>
//     <NavigationContainer>...</NavigationContainer>
//   </CustomerAuthProvider>

const AuthProvider = createAuthProvider(useAuthStore)

export default AuthProvider