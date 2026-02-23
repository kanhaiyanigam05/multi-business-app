# Auth System — Usage Guide

> Multi-domain authentication for Next.js + React Native, backed by Laravel Sanctum.  
> Three fully isolated domains: **Customer**, **Business**, **Admin** — no shared state, no session bleed.

---

## Table of Contents

1. [File Structure](#1-file-structure)
2. [Setup & Bootstrap](#2-setup--bootstrap)
3. [Domain Overview](#3-domain-overview)
4. [Customer Auth](#4-customer-auth)
5. [Business Auth](#5-business-auth)
6. [Admin Auth](#6-admin-auth)
7. [React Hook Form Integration](#7-react-hook-form-integration)
8. [Route Guards](#8-route-guards)
9. [React Native Setup](#9-react-native-setup)
10. [Laravel Backend Contract](#10-laravel-backend-contract)
11. [Adding a New Domain](#11-adding-a-new-domain)

---

## 1. File Structure

```
auth/
  shared/                          # Pure factories — no domain logic
    constants.js                   # Token keys, store names, flattenErrors, fetchCsrfCookie
    createAuthStore.js             # Zustand store factory
    createAuthProvider.js          # AuthProvider component factory
    createAuthGuards.js            # Route guard component factory

  customer/                        # Everything customer-auth — self-contained
    routes.js                      # Laravel route strings
    store.js                       # Zustand store + all API calls
    useAuth.js             # React hook
    AuthProvider.js        # Bootstrap provider
    Guards.js              # Require, RequireGuest, RequirePermission
    index.js                       # Barrel export

  business/                        # Everything business-auth — self-contained
    routes.js
    store.js
    useBusinessAuth.js
    BusinessAuthProvider.js
    BusinessGuards.js
    index.js

  admin/                           # Everything admin-auth — self-contained
    routes.js
    store.js
    useAdminAuth.js
    AdminAuthProvider.js
    AdminGuards.js
    index.js

  wireAuthHandlers.js              # Wires 401 responses to the correct domain logout
```

**Rule:** `shared/` contains zero API calls and zero domain-specific logic. All auth logic lives inside its own domain folder.

---

## 2. Setup & Bootstrap

### Install dependencies

```bash
npm install zustand axios
```

### Next.js — `pages/_app.js`

Wrap with only the provider(s) your app needs. Don't include all three in a single app.

```jsx
// Customer-facing app
import { AuthProvider } from '@your-org/core/auth/customer'
import '@your-org/core/auth/wireAuthHandlers'   // wire 401 handlers once

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider loadingFallback={<SplashScreen />}>
      <Component {...pageProps} />
    </AuthProvider>
  )
}
```

```jsx
// Business portal app
import { BusinessAuthProvider } from '@your-org/core/auth/business'
import '@your-org/core/auth/wireAuthHandlers'

export default function App({ Component, pageProps }) {
  return (
    <BusinessAuthProvider loadingFallback={<SplashScreen />}>
      <Component {...pageProps} />
    </BusinessAuthProvider>
  )
}
```

```jsx
// Admin panel app
import { AdminAuthProvider } from '@your-org/core/auth/admin'
import '@your-org/core/auth/wireAuthHandlers'

export default function App({ Component, pageProps }) {
  return (
    <AdminAuthProvider loadingFallback={<SplashScreen />}>
      <Component {...pageProps} />
    </AdminAuthProvider>
  )
}
```

### Next.js App Router — `app/layout.js`

```jsx
'use client'
import { CustomerAuthProvider } from '@your-org/core/auth/customer'
import '@your-org/core/auth/wireAuthHandlers'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
```

### What `wireAuthHandlers` does

Reads the route definitions from each domain's `routes.js` and registers a single 401 handler on the shared Axios instance. When a 401 arrives, it matches the failed URL against each domain's routes and calls `forceLogout()` on only the matching domain — other sessions are untouched.

```js
// Import once at app root — never import in components
import '@your-org/core/auth/wireAuthHandlers'
```

---

## 3. Domain Overview

| | Customer | Business | Admin |
|---|---|---|---|
| Token key | `customer_auth_token` | `business_auth_token` | `admin_auth_token` |
| Persist store | `customer-auth` | `business-auth` | `admin-auth` |
| Register | ✅ | ✅ (onboarding payload) | ❌ (disabled) |
| Forgot password | ✅ | ✅ | ✅ |
| Email verification | ✅ | ❌ | ❌ |
| Switch branch | ❌ | ✅ | ❌ |
| Impersonate user | ❌ | ❌ | ✅ |

Each domain's hook exposes only its own relevant methods — no dead methods, no null checks in UI code.

---

## 4. Customer Auth

### Hook API

```js
const {
  // State
  user,               // Laravel user object
  token,              // Bearer token string
  permissions,        // string[] — e.g. ['view-bookings', 'cancel-booking']
  isAuthenticated,    // boolean
  isInitialized,      // boolean — false until /auth/me resolves on mount

  // Actions
  login,              // (credentials, { onSuccess, onError }) => Promise
  register,           // (payload, { onSuccess, onError }) => Promise
  logout,             // ({ onSuccess }) => Promise
  refreshUser,        // () => Promise — re-fetches /auth/me
  forgotPassword,     // (email, { onSuccess, onError }) => Promise
  resetPassword,      // (payload, { onSuccess, onError }) => Promise
  verifyEmail,        // (id, hash, queryString, { onSuccess, onError }) => Promise
  resendVerification, // ({ onSuccess, onError }) => Promise

  // Permission guard
  can,                // (permission: string | string[]) => boolean
} = useAuth()
```

### Basic usage

```jsx
import { useAuth } from '@your-org/core/auth/customer'

export default function ProfilePage() {
  const { user, logout, can } = useAuth()

  return (
    <div>
      <h1>Hello, {user?.name}</h1>
      <p>{user?.email}</p>

      {can('view-bookings') && <BookingHistory />}

      <button onClick={() => logout({ onSuccess: () => window.location.href = '/login' })}>
        Sign Out
      </button>
    </div>
  )
}
```

---

## 5. Business Auth

### Hook API

```js
const {
  user,
  token,
  permissions,
  activeBranch,       // current active branch object — business-specific
  isAuthenticated,
  isInitialized,
  login,
  register,           // accepts business onboarding payload
  logout,
  refreshUser,
  forgotPassword,
  resetPassword,
  switchBranch,       // (branchId, { onSuccess, onError }) => Promise
  can,
} = useBusinessAuth()
```

### Switch branch example

```jsx
import { useBusinessAuth } from '@your-org/core/auth/business'

export default function BranchSelector({ branches }) {
  const { activeBranch, switchBranch } = useBusinessAuth()

  return (
    <select
      value={activeBranch?.id}
      onChange={(e) => switchBranch(e.target.value, {
        onSuccess: () => window.location.reload(),
        onError:   ({ message }) => alert(message),
      })}
    >
      {branches.map(b => (
        <option key={b.id} value={b.id}>{b.name}</option>
      ))}
    </select>
  )
}
```

---

## 6. Admin Auth

### Hook API

```js
const {
  user,
  token,
  permissions,
  isAuthenticated,
  isInitialized,
  isImpersonating,    // boolean — admin-specific
  impersonatedUser,   // object — the user being impersonated
  login,
  logout,             // no register — admin accounts created via Artisan/seeders
  refreshUser,
  forgotPassword,
  resetPassword,
  impersonate,        // (userId, { onSuccess, onError }) => Promise
  stopImpersonating,  // ({ onSuccess, onError }) => Promise
  can,
} = useAdminAuth()
```

### Impersonation example

```jsx
import { useAdminAuth } from '@your-org/core/auth/admin'

export default function UserRow({ user }) {
  const { impersonate, isImpersonating } = useAdminAuth()

  return (
    <tr>
      <td>{user.name}</td>
      <td>
        <button
          disabled={isImpersonating}
          onClick={() => impersonate(user.id, {
            onSuccess: () => window.location.href = '/customer/dashboard',
            onError:   ({ message }) => alert(message),
          })}
        >
          Impersonate
        </button>
      </td>
    </tr>
  )
}
```

---

## 7. React Hook Form Integration

All form examples use `react-hook-form`. The key pattern is mapping Laravel's 422 validation errors directly onto form fields using `setError`.

```bash
npm install react-hook-form
```

### 7.1 Customer Login

```jsx
import { useForm } from 'react-hook-form'
import { useAuth } from '@your-org/core/auth/customer'

export default function CustomerLoginForm() {
  const { login } = useAuth()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (data) => {
    await login(data, {
      onSuccess: () => {
        window.location.href = '/dashboard'
      },
      onError: ({ message, validationErrors }) => {
        // Map Laravel 422 field errors directly onto form fields
        if (validationErrors) {
          Object.entries(validationErrors).forEach(([field, msg]) => {
            setError(field, { type: 'server', message: msg })
          })
        } else {
          // Non-field error (wrong credentials, server error, etc.)
          setError('root', { type: 'server', message })
        }
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {errors.root && (
        <p className="text-red-500 text-sm">{errors.root.message}</p>
      )}

      <div>
        <label>Email</label>
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
        />
        {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          {...register('password', { required: 'Password is required' })}
        />
        {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  )
}
```

### 7.2 Customer Register

```jsx
import { useForm } from 'react-hook-form'
import { useAuth } from '@your-org/core/auth/customer'

export default function CustomerRegisterForm() {
  const { register: registerUser } = useAuth()

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '', email: '', phone: '',
      password: '', password_confirmation: '',
    },
  })

  const onSubmit = async (data) => {
    await registerUser(data, {
      onSuccess: () => {
        window.location.href = '/dashboard'
      },
      onError: ({ message, validationErrors }) => {
        if (validationErrors) {
          Object.entries(validationErrors).forEach(([field, msg]) => {
            setError(field, { type: 'server', message: msg })
          })
        } else {
          setError('root', { type: 'server', message })
        }
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {errors.root && <p className="text-red-500 text-sm">{errors.root.message}</p>}

      <div>
        <label>Full Name</label>
        <input {...register('name', { required: 'Name is required' })} />
        {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
      </div>

      <div>
        <label>Email</label>
        <input type="email" {...register('email', { required: 'Email is required' })} />
        {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
      </div>

      <div>
        <label>Phone (optional)</label>
        <input type="tel" {...register('phone')} />
        {errors.phone && <span className="text-red-500 text-xs">{errors.phone.message}</span>}
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Minimum 8 characters' } })}
        />
        {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
      </div>

      <div>
        <label>Confirm Password</label>
        <input
          type="password"
          {...register('password_confirmation', {
            required: 'Please confirm your password',
            validate: (val) => val === watch('password') || 'Passwords do not match',
          })}
        />
        {errors.password_confirmation && (
          <span className="text-red-500 text-xs">{errors.password_confirmation.message}</span>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account...' : 'Create Account'}
      </button>
    </form>
  )
}
```

### 7.3 Business Register (Onboarding)

Business registration has a different payload shape — collects business details, not just user credentials.

```jsx
import { useForm } from 'react-hook-form'
import { useBusinessAuth } from '@your-org/core/auth/business'

export default function BusinessRegisterForm() {
  const { register: registerBusiness } = useBusinessAuth()

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      owner_name: '', business_name: '', business_type: '',
      email: '', phone: '', address: '',
      password: '', password_confirmation: '',
    },
  })

  const onSubmit = async (data) => {
    await registerBusiness(data, {
      onSuccess: () => {
        window.location.href = '/business/dashboard'
      },
      onError: ({ message, validationErrors }) => {
        if (validationErrors) {
          Object.entries(validationErrors).forEach(([field, msg]) => {
            setError(field, { type: 'server', message: msg })
          })
        } else {
          setError('root', { type: 'server', message })
        }
      },
    })
  }

  const Field = ({ name, label, type = 'text', rules = {} }) => (
    <div>
      <label>{label}</label>
      <input type={type} {...register(name, rules)} />
      {errors[name] && <span className="text-red-500 text-xs">{errors[name].message}</span>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {errors.root && <p className="text-red-500 text-sm">{errors.root.message}</p>}

      <Field name="owner_name"    label="Owner Name"     rules={{ required: 'Required' }} />
      <Field name="business_name" label="Business Name"  rules={{ required: 'Required' }} />

      <div>
        <label>Business Type</label>
        <select {...register('business_type', { required: 'Select a business type' })}>
          <option value="">Select type...</option>
          <option value="salon">Salon</option>
          <option value="spa">Spa</option>
          <option value="barbershop">Barbershop</option>
          <option value="fitness">Fitness</option>
        </select>
        {errors.business_type && <span className="text-red-500 text-xs">{errors.business_type.message}</span>}
      </div>

      <Field name="email"   label="Business Email" type="email" rules={{ required: 'Required' }} />
      <Field name="phone"   label="Phone"                       rules={{ required: 'Required' }} />
      <Field name="address" label="Address" />

      <Field
        name="password" label="Password" type="password"
        rules={{ required: 'Required', minLength: { value: 8, message: 'Min 8 characters' } }}
      />
      <Field
        name="password_confirmation" label="Confirm Password" type="password"
        rules={{
          required: 'Required',
          validate: (val) => val === watch('password') || 'Passwords do not match',
        }}
      />

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Registering...' : 'Register Business'}
      </button>
    </form>
  )
}
```

### 7.4 Forgot Password

```jsx
import { useForm } from 'react-hook-form'
import { useAuth } from '@your-org/core/auth/customer'
// or useBusinessAuth / useAdminAuth — same pattern

export default function ForgotPasswordForm() {
  const { forgotPassword } = useAuth()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({ defaultValues: { email: '' } })

  const onSubmit = async ({ email }) => {
    await forgotPassword(email, {
      onError: ({ message }) => {
        setError('root', { type: 'server', message })
      },
    })
    // isSubmitSuccessful becomes true — show success message
  }

  if (isSubmitSuccessful) {
    return <p className="text-green-600">Reset link sent! Check your email.</p>
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {errors.root && <p className="text-red-500 text-sm">{errors.root.message}</p>}

      <div>
        <label>Email Address</label>
        <input
          type="email"
          {...register('email', {
            required: 'Email is required',
            pattern:  { value: /^\S+@\S+$/i, message: 'Invalid email' },
          })}
        />
        {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Reset Link'}
      </button>
    </form>
  )
}
```

### 7.5 Reset Password

```jsx
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@your-org/core/auth/customer'

export default function ResetPasswordForm() {
  const { resetPassword } = useAuth()
  const searchParams = useSearchParams()

  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    defaultValues: { password: '', password_confirmation: '' },
  })

  const onSubmit = async (data) => {
    await resetPassword(
      {
        token:                 searchParams.get('token'),
        email:                 searchParams.get('email'),
        password:              data.password,
        password_confirmation: data.password_confirmation,
      },
      {
        onSuccess: () => {
          // isSubmitSuccessful shows success message, then redirect
          setTimeout(() => window.location.href = '/login', 2000)
        },
        onError: ({ message, validationErrors }) => {
          if (validationErrors) {
            Object.entries(validationErrors).forEach(([field, msg]) => {
              setError(field, { type: 'server', message: msg })
            })
          } else {
            setError('root', { type: 'server', message })
          }
        },
      }
    )
  }

  if (isSubmitSuccessful) {
    return <p className="text-green-600">Password reset! Redirecting to login...</p>
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {errors.root && <p className="text-red-500 text-sm">{errors.root.message}</p>}

      <div>
        <label>New Password</label>
        <input
          type="password"
          {...register('password', {
            required:  'Password is required',
            minLength: { value: 8, message: 'Minimum 8 characters' },
          })}
        />
        {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
      </div>

      <div>
        <label>Confirm New Password</label>
        <input
          type="password"
          {...register('password_confirmation', {
            required: 'Please confirm your password',
            validate: (val) => val === watch('password') || 'Passwords do not match',
          })}
        />
        {errors.password_confirmation && (
          <span className="text-red-500 text-xs">{errors.password_confirmation.message}</span>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Resetting...' : 'Reset Password'}
      </button>
    </form>
  )
}
```

### 7.6 Admin Login (No Register Link)

```jsx
import { useForm } from 'react-hook-form'
import { useAdminAuth } from '@your-org/core/auth/admin'

export default function AdminLoginForm() {
  const { login } = useAdminAuth()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = async (data) => {
    await login(data, {
      onSuccess: () => {
        window.location.href = '/admin/dashboard'
      },
      onError: ({ message, validationErrors }) => {
        if (validationErrors) {
          Object.entries(validationErrors).forEach(([field, msg]) => {
            setError(field, { type: 'server', message: msg })
          })
        } else {
          setError('root', { type: 'server', message })
        }
      },
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {errors.root && (
        <div className="bg-red-50 border border-red-200 rounded p-3">
          <p className="text-red-600 text-sm">{errors.root.message}</p>
        </div>
      )}

      <div>
        <label>Admin Email</label>
        <input
          type="email"
          {...register('email', { required: 'Email is required' })}
        />
        {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
      </div>

      <div>
        <label>Password</label>
        <input
          type="password"
          {...register('password', { required: 'Password is required' })}
        />
        {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in...' : 'Admin Sign In'}
      </button>

      {/* No register link — admin accounts are created via Artisan */}
    </form>
  )
}
```

### 7.7 Reusable `useServerErrors` helper

Since the `setError` pattern repeats across every form, extract it once:

```js
// hooks/useServerErrors.js
import { useCallback } from 'react'

/**
 * Maps Laravel 422 validation errors onto react-hook-form fields.
 * Usage: const { applyServerErrors } = useServerErrors(setError)
 */
export const useServerErrors = (setError) => {
  const applyServerErrors = useCallback(
    ({ message, validationErrors }) => {
      if (validationErrors) {
        Object.entries(validationErrors).forEach(([field, msg]) => {
          setError(field, { type: 'server', message: msg })
        })
      } else {
        setError('root', { type: 'server', message })
      }
    },
    [setError]
  )

  return { applyServerErrors }
}
```

Now every form becomes:

```jsx
const { applyServerErrors } = useServerErrors(setError)

await login(data, {
  onSuccess: () => router.push('/dashboard'),
  onError:   applyServerErrors,   // ← clean one-liner
})
```

---

## 8. Route Guards

Guards are components that protect pages/screens. Each domain has its own set — they never cross-read.

### Protect a page (Next.js)

```jsx
import { Require }     from '@your-org/core/auth/customer'
import { RequireBusiness }     from '@your-org/core/auth/business'
import { RequireAdmin }        from '@your-org/core/auth/admin'

// Customer page
export default function CustomerDashboard() {
  return (
    <Require redirectTo="/login">
      <DashboardContent />
    </Require>
  )
}

// Business page
export default function BusinessDashboard() {
  return (
    <RequireBusiness redirectTo="/business/login">
      <DashboardContent />
    </RequireBusiness>
  )
}

// Admin page
export default function AdminDashboard() {
  return (
    <RequireAdmin redirectTo="/admin/login">
      <AdminContent />
    </RequireAdmin>
  )
}
```

### Redirect authenticated users away from login pages

```jsx
import { RequireGuest } from '@your-org/core/auth/customer'

export default function LoginPage() {
  return (
    <RequireGuest redirectTo="/dashboard">
      <CustomerLoginForm />
    </RequireGuest>
  )
}
```

### Permission-gated sections

```jsx
import { RequireBusinessPermission } from '@your-org/core/auth/business'

export default function BusinessSettings() {
  return (
    <div>
      <GeneralSettings />

      <RequireBusinessPermission
        permission="manage-staff"
        fallback={<p className="text-gray-500">You don't have permission to manage staff.</p>}
      >
        <StaffManagement />
      </RequireBusinessPermission>

      <RequireBusinessPermission permission={['view-reports', 'export-data']}>
        <AnalyticsDashboard />
      </RequireBusinessPermission>
    </div>
  )
}
```

### Inline permission check

```jsx
const { can } = useBusinessAuth()

return (
  <div>
    <h2>Services</h2>
    {can('manage-services') && (
      <button onClick={openAddServiceModal}>+ Add Service</button>
    )}
  </div>
)
```

### Guard props reference

| Prop | Type | Default | Description |
|---|---|---|---|
| `redirectTo` | `string` | `/login` | URL to redirect to on web |
| `onRedirect` | `function` | `null` | Callback for React Native navigation |
| `fallback` | `ReactNode` | `null` | Render instead of redirecting |

---

## 9. React Native Setup

Call `setTokenAdapter` once at the very top of `App.js`, before any component renders.

```js
// apps/mobile/App.js
import * as SecureStore from 'expo-secure-store'
import { useAuthStore } from '@your-org/core/auth/customer'
import { useBusinessAuthStore } from '@your-org/core/auth/business'
import '@your-org/core/auth/wireAuthHandlers'

// Inject SecureStore adapters — MUST be called before any component mounts
useAuthStore.setTokenAdapter({
  get:   ()    => SecureStore.getItemAsync('customer_auth_token'),
  set:   (val) => SecureStore.setItemAsync('customer_auth_token', val),
  clear: ()    => SecureStore.deleteItemAsync('customer_auth_token'),
})

useBusinessAuthStore.setTokenAdapter({
  get:   ()    => SecureStore.getItemAsync('business_auth_token'),
  set:   (val) => SecureStore.setItemAsync('business_auth_token', val),
  clear: ()    => SecureStore.deleteItemAsync('business_auth_token'),
})

export default function App() {
  return (
    <AuthProvider loadingFallback={<SplashScreen />}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </AuthProvider>
  )
}
```

### Protect a screen (React Native)

```jsx
import { Require } from '@your-org/core/auth/customer'

export default function HomeScreen({ navigation }) {
  return (
    <Require onRedirect={() => navigation.replace('Login')}>
      <HomeContent />
    </Require>
  )
}
```

---

## 10. Laravel Backend Contract

The store files expect these response shapes from Laravel.

### Login / Register response

```json
{
  "data": {
    "user": { "id": 1, "name": "John Doe", "email": "john@example.com", "permissions": ["view-bookings"] },
    "token": "1|abc123..."
  }
}
```

Or flat (without wrapping `data` key):

```json
{
  "user":  { "id": 1, "name": "John Doe" },
  "token": "1|abc123..."
}
```

Both are handled — the store does `data.data ?? data`.

### `/auth/me` response

```json
{
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "permissions": ["view-bookings", "cancel-booking"]
  }
}
```

### 422 Validation error response

```json
{
  "message": "The email field is required.",
  "errors": {
    "email":    ["The email field is required."],
    "password": ["The password must be at least 8 characters."]
  }
}
```

The store's `flattenErrors` util converts `{ field: ['msg1'] }` → `{ field: 'msg1' }` and react-hook-form's `setError` maps it onto form fields automatically.

### Recommended Laravel guards (`config/auth.php`)

```php
'guards' => [
  'customer' => ['driver' => 'sanctum', 'provider' => 'customers'],
  'business' => ['driver' => 'sanctum', 'provider' => 'businesses'],
  'admin'    => ['driver' => 'sanctum', 'provider' => 'admins'],
],
```

---

## 11. Adding a New Domain

To add a new domain (e.g. `vendor`), follow this checklist:

1. **Add constants** in `shared/constants.js`:
   ```js
   export const AUTH_DOMAINS = { ..., VENDOR: 'vendor' }
   export const TOKEN_KEYS   = { ..., vendor: 'vendor_auth_token' }
   export const STORE_NAMES  = { ..., vendor: 'vendor-auth' }
   ```

2. **Create `auth/vendor/` folder** with these files:
    - `routes.js` — all Laravel route strings
    - `store.js` — `createAuthStore(AUTH_DOMAINS.VENDOR, ({ set, get, tokenStorage }) => ({...}))`
    - `useVendorAuth.js` — hook wrapping the store
    - `VendorAuthProvider.js` — `createAuthProvider(useVendorAuthStore)`
    - `VendorGuards.js` — `createAuthGuards(useVendorAuthStore)`
    - `index.js` — barrel export

3. **Wire 401 handler** in `wireAuthHandlers.js`:
   ```js
   import useVendorAuthStore from './vendor/store'
   import VENDOR_ROUTES      from './vendor/routes'

   const domainMap = [
     ...existing,
     { label: 'vendor', store: useVendorAuthStore, fragments: Object.values(VENDOR_ROUTES).filter(Boolean) },
   ]
   ```

4. **Wrap app root** with `VendorAuthProvider` and import `wireAuthHandlers`.

The shared factories (`createAuthStore`, `createAuthProvider`, `createAuthGuards`) require zero changes.