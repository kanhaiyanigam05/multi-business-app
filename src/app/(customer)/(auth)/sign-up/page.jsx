'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from "next/image";

const SignUpPage = () => {
    const [reminders, setReminders] = useState('Email');
    const [promoEmails, setPromoEmails] = useState('Email');
    const [agreed, setAgreed] = useState(false);

    const ToggleGroup = ({ options, value, onChange }) => (
        <div className="flex gap-2">
            {options.map((opt) => (
                <button
                    key={opt}
                    type="button"
                    onClick={() => onChange(opt)}
                    className={`px-4 py-1.5 text-sm rounded border transition ${
                        value === opt
                            ? 'border-blue-500 text-blue-600 bg-white'
                            : 'border-gray-300 text-gray-600 bg-white hover:bg-gray-50'
                    }`}
                >
                    {opt}
                </button>
            ))}
        </div>
    );

    return (
        <section className="bg-gray-100 min-h-screen flex items-center justify-center">
            <Link href="/" className="fixed top-5 right-6 text-gray-500 hover:text-gray-800 transition text-xl font-light cursor-pointer">
                &#x2715;
            </Link>

            <div className="bg-white rounded-xl shadow-sm w-full max-w-[400px] px-8 py-8 my-8">
                {/* Logo */}
                <div className="flex justify-center mb-6">
                    <Image src={"/images/logo/logo.png"} alt="Chexaf Logo" width={120} height={50} />
                </div>

                {/* Social sign up */}
                <p className="text-center text-sm text-gray-600 mb-4">
                    Sign up with{' '}
                    <a href="#" className="text-blue-500 hover:underline">Facebook</a>
                    {' '}or{' '}
                    <a href="#" className="text-green-500 hover:underline">Google</a>
                    {' '}or{' '}
                    <a href="#" className="text-gray-800 hover:underline">Apple</a>
                </p>

                {/* Divider */}
                <div className="flex items-center gap-3 mb-5">
                    <hr className="flex-1 border-gray-200" />
                    <span className="text-gray-400 text-xs">or</span>
                    <hr className="flex-1 border-gray-200" />
                </div>

                <form className="flex flex-col gap-3">
                    {/* Name row */}
                    <div className="flex flex-wrap gap-2">
                        <input
                            type="text"
                            placeholder="First Name"
                            className="flex-1 border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-gray-400 transition"
                        />
                        <input
                            type="text"
                            placeholder="Last Name"
                            className="flex-1 border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-gray-400 transition"
                        />
                    </div>

                    {/* Phone */}
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden focus-within:border-gray-400 transition">
                        <div className="flex items-center gap-1.5 px-3 py-2.5 border-r border-gray-300 bg-white cursor-pointer">
                            <span className="text-base">🇺🇸</span>
                            <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                        <div className="flex items-center gap-2 flex-1 px-3">
                            <span className="text-sm text-gray-500">+1</span>
                            <input
                                type="tel"
                                placeholder="Mobile Number"
                                className="flex-1 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center border border-gray-300 rounded px-3 py-2.5 gap-2 focus-within:border-gray-400 transition">
                        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 6.75L2.25 6.75" />
                        </svg>
                        <input
                            type="email"
                            placeholder="Email"
                            className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
                        />
                    </div>

                    {/* Password */}
                    <div className="flex items-center border border-gray-300 rounded px-3 py-2.5 gap-2 focus-within:border-gray-400 transition">
                        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                        </svg>
                        <input
                            type="password"
                            placeholder="Password"
                            className="flex-1 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent"
                        />
                    </div>

                    {/* Gender */}
                    <div className="relative">
                        <select className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-500 appearance-none outline-none focus:border-gray-400 transition bg-white">
                            <option value="">Select Gender (optional)</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                            <option value="prefer_not">Prefer not to say</option>
                        </select>
                        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    {/* Appointment Reminders */}
                    <div className="mt-1">
                        <p className="text-sm font-semibold text-gray-800 mb-2">Appointment Reminders:</p>
                        <ToggleGroup
                            options={['Email', 'Text', 'None']}
                            value={reminders}
                            onChange={setReminders}
                        />
                    </div>

                    {/* Promotional Emails */}
                    <div>
                        <p className="text-sm font-semibold text-gray-800 mb-2">Promotional Emails:</p>
                        <ToggleGroup
                            options={['Email', 'None']}
                            value={promoEmails}
                            onChange={setPromoEmails}
                        />
                    </div>

                    {/* Agreement */}
                    <label className="flex items-start gap-2.5 cursor-pointer mt-1">
                        <input
                            type="checkbox"
                            checked={agreed}
                            onChange={(e) => setAgreed(e.target.checked)}
                            className="w-3.5 h-3.5 mt-0.5 accent-primary-500 cursor-pointer flex-shrink-0"
                        />
                        <span className="text-xs text-gray-600 leading-relaxed">
                            By creating an account, I agree to Chexaf's{' '}
                            <a href="#" className="text-blue-500 hover:underline">user agreement</a>
                            {' '}and{' '}
                            <a href="#" className="text-blue-500 hover:underline">privacy policy</a>.
                        </span>
                    </label>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-primary-500 hover:bg-primary-600 transition text-white text-sm font-semibold py-3 rounded mt-1 cursor-pointer"
                    >
                        Create Account
                    </button>
                </form>

                <p className="text-center text-sm text-gray-600 mt-5">
                    Already have an account?{' '}
                    <Link href="/login" className="text-blue-500 hover:underline">Log in</Link>
                </p>
            </div>
        </section>
    );
};

export default SignUpPage;