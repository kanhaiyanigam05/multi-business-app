'use client';

import {Upload } from 'lucide-react';

const PhoneInput = ({ label, placeholder }) => (
    <div>
        <label className="block text-sm text-gray-700 mb-1">{label}</label>
        <div className="flex items-center border border-gray-300 rounded overflow-hidden focus-within:border-gray-400 transition">
            <div className="flex items-center gap-1 px-2 py-2.5 border-r border-gray-300 bg-white cursor-pointer">
                <span>🇺🇸</span>
                <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
            </div>
            <div className="flex items-center gap-1 flex-1 px-3">
                <span className="text-sm text-gray-500">+1</span>
                <input type="tel" placeholder={placeholder} className="flex-1 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent" />
            </div>
        </div>
    </div>
);

const Field = ({ label, placeholder, value, type = 'text' }) => (
    <div>
        <label className="block text-sm text-gray-700 mb-1">{label}</label>
        <input
            type={type}
            defaultValue={value}
            placeholder={placeholder}
            className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none focus:border-gray-400 transition"
        />
    </div>
);

const ProfilePage = () => {

    return (
        <div className={"px-10 py-8"}>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Profile</h1>

            {/* Profile Photo */}
            <div className="flex items-start gap-6 mb-8">
                <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-gray-400 transition bg-white flex-shrink-0">
                    <Upload className="w-7 h-7 text-gray-400" />
                    <span className="text-sm text-blue-500 font-medium">Choose File</span>
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-800 mb-1">Profile Photo:</p>
                    <p className="text-sm text-gray-500 leading-relaxed">
                        Your profile photo shows when you book an appointment to allow the business to better serve you.
                    </p>
                </div>
            </div>

            <div className="h-px bg-gray-200 mb-6" />

            {/* Form Grid */}
            <div className="grid grid-cols-2 gap-5">
                <Field label="First Name:" value="Himanshu" />
                <Field label="Last Name:" value="Singh" />
                <Field label="Email:" value="himanshuegss096@gmail.com" type="email" />
                <Field label="Username:" value="himanshuegss096@gmail.com" />

                {/* Address Line 1 */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">Address Line 1</label>
                    <div className="flex items-center border border-gray-300 rounded overflow-hidden focus-within:border-gray-400 transition">
                        <div className="flex items-center gap-1 px-2 py-2.5 border-r border-gray-300 bg-white cursor-pointer">
                            <span>🇺🇸</span>
                            <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                        <input type="text" placeholder="Address Line 1" className="flex-1 px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 outline-none bg-transparent" />
                    </div>
                </div>

                <Field label="Address Line 2" placeholder="Address Line 2" />

                <PhoneInput label="Mobile Phone:" placeholder="(928) 937-2050" />
                <PhoneInput label="Night Phone:" placeholder="Enter your night phone" />

                <PhoneInput label="Day Phone:" placeholder="Enter your day phone" />

                {/* Gender */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">Gender:</label>
                    <div className="relative">
                        <select className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-500 appearance-none outline-none focus:border-gray-400 transition bg-white">
                            <option value="">Select Gender (optional)</option>
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                            <option>Prefer not to say</option>
                        </select>
                        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">This information is shared with your service provider to better serve you.</p>
                </div>

                {/* Birth Date — spans left col */}
                <div>
                    <label className="block text-sm text-gray-700 mb-1">Birth Date:</label>
                    <div className="relative">
                        <input
                            type="date"
                            className="w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-gray-500 outline-none focus:border-gray-400 transition"
                        />
                    </div>
                </div>
            </div>

            <div className="h-px bg-gray-200 my-8" />

            {/* Account Management */}
            <h2 className="text-xl font-bold text-gray-900 mb-4">Account Management</h2>

            {/* Save button */}
            <button className="mt-2 px-6 py-2.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-semibold rounded transition">
                Save Changes
            </button>
        </div>
    );
};

export default ProfilePage;