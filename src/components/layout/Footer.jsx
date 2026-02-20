
const Footer = () => {
    return (
        <footer className="w-full bg-[#1e1e1e] rounded-2xl px-10 py-12">

            <div className="flex justify-center gap-6 mb-12">
                <div className="bg-[#2a2a2a] rounded-2xl px-8 py-5 flex flex-col items-center gap-3">
                    <span className="text-gray-300 text-sm">For businesses</span>
                    <div className="flex gap-3">
                        <a href="#" className="bg-black border border-gray-700 rounded-lg px-3 py-2 flex items-center gap-2 hover:border-gray-500 transition">
                            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path
                                    d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                            </svg>
                            <div className="leading-none">
                                <div className="text-gray-400 text-[9px] uppercase tracking-wide">Download on the</div>
                                <div className="text-white text-sm font-semibold">App Store</div>
                            </div>
                        </a>
                        <a href="#" className="bg-black border border-gray-700 rounded-lg px-3 py-2 flex items-center gap-2 hover:border-gray-500 transition">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                                <path d="M3.18 23.76c.3.17.65.2.98.09l11.43-6.61-2.46-2.46-9.95 9.98z" fill="#EA4335"/>
                                <path d="M22.18 10.63l-3.06-1.77-2.74 2.74 2.74 2.74 3.09-1.79c.88-.51.88-1.41-.03-1.92z" fill="#FBBC04"/>
                                <path d="M2.16.24C1.8.46 1.56.85 1.56 1.38v21.24c0 .53.24.92.6 1.14l.12.06 11.89-11.89v-.28L2.28.18l-.12.06z" fill="#4285F4"/>
                                <path d="M15.59 7.54L4.16.93l-.12-.07 11.89 11.89.06-.07 2.69-2.69-3.09-2.45z" fill="#34A853"/>
                            </svg>
                            <div className="leading-none">
                                <div className="text-gray-400 text-[9px] uppercase tracking-wide">Get it on</div>
                                <div className="text-white text-sm font-semibold">Google Play</div>
                            </div>
                        </a>
                    </div>
                </div>

                <div className="bg-[#2a2a2a] rounded-2xl px-8 py-5 flex flex-col items-center gap-3">
                    <span className="text-gray-300 text-sm">For customers</span>
                    <div className="flex gap-3">
                        <a href="#" className="bg-black border border-gray-700 rounded-lg px-3 py-2 flex items-center gap-2 hover:border-gray-500 transition">
                            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                                <path
                                    d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                            </svg>
                            <div className="leading-none">
                                <div className="text-gray-400 text-[9px] uppercase tracking-wide">Download on the</div>
                                <div className="text-white text-sm font-semibold">App Store</div>
                            </div>
                        </a>
                        <a href="#" className="bg-black border border-gray-700 rounded-lg px-3 py-2 flex items-center gap-2 hover:border-gray-500 transition">
                            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                                <path d="M3.18 23.76c.3.17.65.2.98.09l11.43-6.61-2.46-2.46-9.95 9.98z" fill="#EA4335"/>
                                <path d="M22.18 10.63l-3.06-1.77-2.74 2.74 2.74 2.74 3.09-1.79c.88-.51.88-1.41-.03-1.92z" fill="#FBBC04"/>
                                <path d="M2.16.24C1.8.46 1.56.85 1.56 1.38v21.24c0 .53.24.92.6 1.14l.12.06 11.89-11.89v-.28L2.28.18l-.12.06z" fill="#4285F4"/>
                                <path d="M15.59 7.54L4.16.93l-.12-.07 11.89 11.89.06-.07 2.69-2.69-3.09-2.45z" fill="#34A853"/>
                            </svg>
                            <div className="leading-none">
                                <div className="text-gray-400 text-[9px] uppercase tracking-wide">Get it on</div>
                                <div className="text-white text-sm font-semibold">Google Play</div>
                            </div>
                        </a>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-6 gap-8 mb-12">

                <div>
                    <h4 className="text-white font-semibold text-sm mb-4">Find Businesses</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition">Salon</a></li>
                        <li><a href="#" className="hover:text-white transition">Spa</a></li>
                        <li><a href="#" className="hover:text-white transition">Medical Spa</a></li>
                        <li><a href="#" className="hover:text-white transition">Barber</a></li>
                        <li><a href="#" className="hover:text-white transition">Daily Deals</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold text-sm mb-4">Business Software</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition">Booth Renter</a></li>
                        <li><a href="#" className="hover:text-white transition">Salon</a></li>
                        <li><a href="#" className="hover:text-white transition">Spa</a></li>
                        <li><a href="#" className="hover:text-white transition">Medical Spa</a></li>
                        <li><a href="#" className="hover:text-white transition">Barber</a></li>
                        <li><a href="#" className="hover:text-white transition">Tanning</a></li>
                        <li><a href="#" className="hover:text-white transition">Nail</a></li>
                        <li><a href="#" className="hover:text-white transition">Pilates</a></li>
                        <li><a href="#" className="hover:text-white transition">Mental Health</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold text-sm mb-4">Business Features</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition">Online Booking</a></li>
                        <li><a href="#" className="hover:text-white transition">Calendar</a></li>
                        <li><a href="#" className="hover:text-white transition">Pay Later</a></li>
                        <li><a href="#" className="hover:text-white transition">MySite</a></li>
                        <li><a href="#" className="hover:text-white transition">Forms</a></li>
                        <li><a href="#" className="hover:text-white transition">Reports</a></li>
                        <li><a href="#" className="hover:text-white transition">Vagaro Capital</a></li>
                        <li><a href="#" className="hover:text-white transition">Branded App</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold text-sm mb-4">Business Products</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition">PayPro</a></li>
                        <li><a href="#" className="hover:text-white transition">PayPro Mini</a></li>
                        <li><a href="#" className="hover:text-white transition">PayPro Duo</a></li>
                        <li><a href="#" className="hover:text-white transition">Card Reader</a></li>
                        <li><a href="#" className="hover:text-white transition">Pay Swivel Stand</a></li>
                        <li><a href="#" className="hover:text-white transition">QR Scanner</a></li>
                        <li><a href="#" className="hover:text-white transition">Receipt Printer</a></li>
                        <li><a href="#" className="hover:text-white transition">Cash Drawer</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                        <li><a href="#" className="hover:text-white transition">Vagaro Cares</a></li>
                        <li><a href="#" className="hover:text-white transition">Updates</a></li>
                        <li><a href="#" className="hover:text-white transition">Partnerships</a></li>
                        <li><a href="#" className="hover:text-white transition">MySite Updates</a></li>
                        <li><a href="#" className="hover:text-white transition">iconic.25</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-semibold text-sm mb-4">Resources</h4>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><a href="#" className="hover:text-white transition">Status</a></li>
                        <li><a href="#" className="hover:text-white transition">Support</a></li>
                        <li><a href="#" className="hover:text-white transition">Blog</a></li>
                        <li><a href="#" className="hover:text-white transition">Newsroom</a></li>
                        <li><a href="#" className="hover:text-white transition">Compare Us</a></li>
                    </ul>
                </div>

            </div>

            <hr className="border-gray-700 mb-6"/>

            <div className="flex items-center justify-between mb-6">
                <div className="relative">
                    <select className="appearance-none bg-[#2a2a2a] text-gray-300 text-sm pl-10 pr-8 py-2.5 rounded-lg border border-gray-700 focus:outline-none cursor-pointer">
                        <option>United States</option>
                        <option>United Kingdom</option>
                        <option>Canada</option>
                        <option>Australia</option>
                    </select>
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base pointer-events-none">🇺🇸</span>
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                    </svg>
                </div>

                <div className="flex items-center gap-5">
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                        </svg>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                        </svg>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                        </svg>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                        </svg>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-white transition">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path
                                d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
                        </svg>
                    </a>
                </div>
            </div>

            <hr className="border-gray-700 mb-6"/>

            <div className="mb-6">
                <p className="text-gray-400 text-sm mb-1">
                    Contact Sales: <a href="tel:+19257180971" className="text-gray-300 underline hover:text-white">(925) 718-0971 ext. 1</a>
                </p>
                <p className="text-gray-400 text-sm mb-5">
                    Contact Support: <a href="tel:+19254641932" className="text-gray-300 underline hover:text-white">(925) 464-1932 ext. 2</a>
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400 mb-5">
                    <a href="#" className="underline hover:text-white transition">Privacy Policy</a>
                    <a href="#" className="underline hover:text-white transition">User Agreement</a>
                    <a href="#" className="underline hover:text-white transition">Participation Agreement</a>
                    <a href="#" className="underline hover:text-white transition">GDPR</a>
                    <a href="#" className="underline hover:text-white transition">Cookie Preferences</a>
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-5 bg-blue-500 rounded-full relative cursor-pointer flex-shrink-0">
                            <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 right-0.5 shadow"></div>
                        </div>
                        <a href="#" className="underline hover:text-white transition">Your Privacy Choices</a>
                    </div>
                </div>

                <p className="text-gray-500 text-sm">© 2025 Vagaro, Inc.</p>
                <p className="text-gray-500 text-sm">Vagaro Merchant Services is a registered ISO of PNC Bank, N.A., Pittsburgh, PA.</p>
            </div>

            <div className="flex justify-center items-center gap-8 mt-8">
                <div className="flex items-center gap-2 bg-[#2a2a2a] border border-gray-700 rounded-lg px-5 py-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                        </svg>
                    </div>
                    <div>
                        <div className="text-gray-500 text-[9px] uppercase tracking-widest">HIPAA SEAL OF</div>
                        <div className="text-white text-xs font-bold">HIPAA VERIFIED</div>
                    </div>
                </div>

                <div className="flex items-center gap-2 bg-[#2a2a2a] border border-gray-700 rounded-lg px-5 py-3">
                    <div className="w-8 h-8 bg-white rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-blue-700 font-black text-xs">PCI</span>
                    </div>
                    <div className="text-white font-bold text-lg tracking-wide">DSS</div>
                </div>
            </div>

        </footer>
    );
}
export default Footer;
