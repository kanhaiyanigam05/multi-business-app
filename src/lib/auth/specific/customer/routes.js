// ─── Customer Auth Routes ─────────────────────────────────────────────────────
// All Laravel API routes for the customer guard.
// This is the ONLY file to update when customer routes change on the backend.

const AUTH_ROUTES = {
    csrfCookie:     '/sanctum/csrf-cookie',
    login:          '/customer/login',
    register:       '/customer/register',
    logout:         '/customer/logout',
    me:             '/customer/me',
    forgotPassword: '/customer/forgot-password',
    resetPassword:  '/customer/reset-password',
    verifyEmail:    '/customer/email/verify',
    resendVerify:   '/customer/email/resend',
}

export default AUTH_ROUTES;