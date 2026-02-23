"use client";
import Link from "next/link";
import Image from "next/image";
import {useAuth} from "@/lib/auth/specific/customer";
import {useForm} from "react-hook-form";
import {useServerErrors} from "@/hooks/useServerErrors";

const LoginPage = () => {
    const { login } = useAuth();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: { email: '', password: '' },
    });

    const { applyServerErrors } = useServerErrors(setError);

    const onSubmit = async (data) => {
        await login(data, {
            onSuccess: () => {
                window.location.href = '/dashboard'
            },
            onError: applyServerErrors,
        })
    }


    return (
        <section className="bg-gray-100 min-h-screen flex items-center justify-center">
            <Link href={'/'} className="fixed top-5 right-6 text-gray-500 hover:text-gray-800 transition text-xl font-light cursor-pointer">&#x2715;</Link>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm w-full max-w-[360px] px-8 py-8">
                <div className="flex justify-center mb-6">
                    <Image src={"/images/logo/logo.png"} alt="Chexaf Logo" width={120} height={50} />
                </div>
                <div className="flex flex-col gap-3 mb-5">

                    <button className="w-full bg-[#3b5998] hover:bg-[#344e86] transition text-white text-sm font-semibold py-2.5 rounded flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.514c-1.491 0-1.956.932-1.956 1.888v2.262h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
                        </svg>
                        Log In with Facebook
                    </button>

                    <button className="w-full bg-white hover:bg-gray-50 transition text-gray-700 text-sm font-semibold py-2.5 rounded border border-gray-300 flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Log In with Google
                    </button>

                    <button className="w-full bg-black hover:bg-gray-900 transition text-white text-sm font-semibold py-2.5 rounded flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                        </svg>
                        Sign in with Apple
                    </button>
                </div>

                <div className="flex items-center gap-3 mb-5">
                    <hr className="flex-1 border-gray-200" />
                    <span className="text-gray-400 text-xs whitespace-nowrap">or Log In with Chexaf</span>
                    <hr className="flex-1 border-gray-200" />
                </div>

                <div className="flex flex-col gap-3 mb-4">

                    <div className="flex items-center border border-gray-300 rounded px-3 py-2.5 gap-2 focus-within:border-gray-400 transition">
                        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 6.75L2.25 6.75"/>
                        </svg>
                        <input
                            type="email"
                            placeholder="Email"
                            className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
                            {...register('email', { required: 'Email is required' })}
                        />
                        {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
                    </div>

                    <div className="flex items-center border border-gray-300 rounded px-3 py-2.5 gap-2 focus-within:border-gray-400 transition">
                        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"/>
                        </svg>
                        <input
                            type="password"
                            placeholder="Password"
                            className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
                            {...register('password', { required: 'Password is required' })}
                        />
                        {errors.password && <span className="text-red-500 text-xs">{errors.password.message}</span>}
                    </div>
                </div>

                <div className="flex items-center justify-between mb-5">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-3.5 h-3.5 accent-primary-500 cursor-pointer" />
                        <span className="text-sm text-gray-600">Remember Me</span>
                    </label>
                    <a href="#" className="text-sm text-blue-500 hover:underline">Forgot Password?</a>
                </div>

                <button type={'submit'} className="w-full bg-primary-500 hover:bg-primary-600 transition text-white text-sm font-semibold py-3 rounded mb-6 cursor-pointer">
                    Login
                </button>

                <p className="text-center text-sm text-gray-600">
                    Don&#39;t have an account?
                    <Link href={'/sign-up'} className="text-blue-500 hover:underline ml-1">Sign Up Now</Link>
                </p>
            </form>
        </section>
    );
}
export default LoginPage;