// ─── Business Auth Routes ─────────────────────────────────────────────────────
// All Laravel API routes for the business guard.
// Business routes intentionally differ from customer routes —
// different path structure, different onboarding endpoint, different profile path.

const BUSINESS_ROUTES = {
    csrfCookie:        '/sanctum/csrf-cookie',
    login:             '/api/v1/business/auth/login',
    register:          '/api/v1/business/onboarding/register', // multi-step onboarding
    logout:            '/api/v1/business/auth/logout',
    me:                '/api/v1/business/profile/me',          // returns business profile shape
    forgotPassword:    '/api/v1/business/auth/forgot-password',
    resetPassword:     '/api/v1/business/auth/reset-password',
    switchBranch:      '/api/v1/business/auth/switch-branch',  // business-specific
    refreshToken:      '/api/v1/business/auth/refresh',        // business-specific
}

export default BUSINESS_ROUTES