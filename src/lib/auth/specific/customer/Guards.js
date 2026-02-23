"use client";
import {createAuthGuards} from "@/lib/auth/shared/createAuthGuards";
import useAuthStore  from './store'

// Customer-specific route guards.
// These ONLY read the customer store — never business or admin.

const {
    RequireAuth:       Require,
    RequireGuest:      RequireGuest,
    RequirePermission: RequirePermission,
} = createAuthGuards(useAuthStore)

export { Require, RequireGuest, RequirePermission }

// ─── Usage ────────────────────────────────────────────────────────────────────
//
// Protect a page — only authenticated customers pass:
//   <RequireCustomer redirectTo="/login">
//     <Dashboard />
//   </RequireCustomer>
//
// Redirect logged-in customers away from login page:
//   <RequireCustomerGuest redirectTo="/dashboard">
//     <LoginForm />
//   </RequireCustomerGuest>
//
// Permission-gated section:
//   <RequireCustomerPermission permission="view-bookings" fallback={<p>No access.</p>}>
//     <BookingHistory />
//   </RequireCustomerPermission>
//
// React Native — pass onRedirect instead of redirectTo:
//   <RequireCustomer onRedirect={() => navigation.replace('Login')}>
//     <HomeScreen />
//   </RequireCustomer>