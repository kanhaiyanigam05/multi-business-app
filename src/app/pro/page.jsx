import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

const ProPage = () => {
    return (
        <>
            <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-primary-900 text-white text-sm py-3 px-4 flex items-center justify-center gap-4">
                <span className="font-semibold text-lg"><span className="strikethrough text-gray-400 text-base mr-1">$30</span> $23.99/month</span>
                <span className="text-gray-300 hidden sm:inline">Low 2.2% – 2.6% processing rates. We&#39;ll make the switch for you!</span>
                <Link href="/" className="bg-primary-500 hover:bg-primary-600 transition text-white font-semibold text-sm px-4 py-1.5 rounded-full ml-2">Try for Free →</Link>
            </div>

            <Header search={true} />
            {/*<header className="border-b border-gray-100 px-8 py-4 flex items-center justify-between sticky top-0 bg-white z-50">
                <div className="flex items-center gap-10">
                    <Link href="/" className="text-primary-500 font-bold text-xl italic">chexaf</Link>
                    <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-gray-700">
                        <Link href="#" className="text-primary-500 flex items-center gap-1">Book a Service <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg></Link>
                        <Link href="#" className="hover:text-gray-900">Business Types</Link>
                        <Link href="#" className="hover:text-gray-900">Features</Link>
                        <Link href="#" className="hover:text-gray-900">Products</Link>
                        <Link href="#" className="hover:text-gray-900">Multi-location</Link>
                        <Link href="#" className="hover:text-gray-900">Pricing</Link>
                        <Link href="#" className="hover:text-gray-900">Contact Sales</Link>
                        <Link href="#" className="hover:text-gray-900">Support</Link>
                        <Link href="#" className="hover:text-gray-900">Resources</Link>
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-sm text-gray-700">
                        <span>🇺🇸</span><span>US</span>
                    </div>
                    <button className="text-sm font-medium text-gray-700 hover:text-gray-900">Log In</button>
                    <button className="bg-primary-500 hover:bg-primary-600 transition text-white text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer">Start Free Trial</button>
                </div>
            </header>*/}

            <section className="flex items-stretch min-h-[520px] overflow-hidden bg-white">
                <div className="flex-1 flex flex-col justify-center px-16 py-16">
                    <p className="text-primary-500 font-bold text-xs uppercase tracking-widest mb-4">Appointment Scheduling Software for<br/>Beauty, Wellness, & Fitness</p>
                    <h1 className="text-5xl font-extrabold leading-tight text-gray-900 mb-5">Get Found, Get<br/>Booked, Get Paid</h1>
                    <p className="text-gray-600 text-base max-w-md mb-8 leading-relaxed">Join thousands of salon, spa, and fitness businesses saving time with Chexaf&#39;s all-in-one platform. Book, manage, and relax while we handle the rest.</p>
                    <div className="flex items-center gap-4 mb-8">
                        <button className="bg-primary-500 hover:bg-primary-600 transition text-white font-semibold px-7 py-3.5 rounded-full">Start Free Trial</button>
                        <a href="#" className="text-gray-700 font-medium hover:text-gray-900">Contact us →</a>
                    </div>
                    <div className="flex items-center gap-7">
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                                <svg className="w-4 h-4" viewBox="0 0 40 40"><path d="M20 3L26 14H38L28 21L32 34L20 27L8 34L12 21L2 14H14L20 3Z" fill="#FF6B35"/><path d="M20 3L26 14H38L28 21L32 34L20 27L8 34L12 21L2 14H14L20 3Z" fill="none" stroke="#FF6B35" strokeWidth="1"/></svg>
                                <span className="text-sm font-bold text-gray-800">Capterra</span>
                            </div>
                            <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-yellow-400 text-sm">★★★★</span><span className="text-yellow-300 text-sm">★</span>
                                <span className="text-xs text-gray-500 ml-1">4.7</span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                                <span className="text-blue-500 font-bold text-sm">≫</span>
                                <span className="text-sm font-bold text-gray-800">GetApp</span>
                            </div>
                            <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-yellow-400 text-sm">★★★★</span><span className="text-yellow-300 text-sm">★</span>
                                <span className="text-xs text-gray-500 ml-1">4.7</span>
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-center gap-1.5">
                                <span className="text-green-500 font-bold text-lg">★</span>
                                <span className="text-sm font-bold text-gray-800">Trustpilot</span>
                            </div>
                            <div className="flex items-center gap-1 mt-0.5">
                                <span className="text-yellow-400 text-sm">★★★★</span><span className="text-gray-300 text-sm">★</span>
                                <span className="text-xs text-gray-500 ml-1">4.4</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-[52%] flex-shrink-0 relative bg-gray-100 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900&q=80" alt="Salon professional with device" className="w-full h-full object-cover object-center" />
                </div>
            </section>

            <section className="py-16 text-center overflow-hidden bg-white">
                <p className="text-primary-500 font-bold text-xs uppercase tracking-widest mb-2">250K Business Professionals Booking on Chexaf</p>
                <h2 className="text-4xl font-bold text-gray-900 mb-2">What&#39;s Your Specialty?</h2>
                <p className="text-gray-500 mb-10">Select your business type to see how we support businesses like yours.</p>

                <div className="relative flex items-center justify-center gap-4 mb-8">
                    <button className="absolute left-6 z-10 w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-gray-600 hover:bg-gray-50">‹</button>
                    <div className="w-36 h-72 rounded-2xl overflow-hidden opacity-50 flex-shrink-0">
                        <img src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80" alt="Spa" className="w-full h-full object-cover" />
                    </div>
                    <div className="w-[700px] h-72 rounded-2xl overflow-hidden relative flex-shrink-0">
                        <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80" alt="Fitness" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-white text-4xl font-bold drop-shadow-lg">Fitness</span>
                        </div>
                    </div>
                    <div className="w-36 h-72 rounded-2xl overflow-hidden opacity-50 flex-shrink-0">
                        <img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80" alt="Beauty" className="w-full h-full object-cover" />
                    </div>
                    <button className="absolute right-6 z-10 w-9 h-9 rounded-full bg-white shadow flex items-center justify-center text-gray-600 hover:bg-gray-50">›</button>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                    <button className="pill-active text-sm font-medium px-4 py-2 rounded-full">All Fitness</button>
                    <button className="pill-inactive text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-50">Yoga</button>
                    <button className="pill-inactive text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-50">Gym</button>
                    <button className="pill-inactive text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-50">Pilates</button>
                    <button className="pill-inactive text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-50">Personal Training</button>
                    <button className="pill-inactive text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-50">Cross Training</button>
                    <button className="pill-inactive text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-50">Cycling</button>
                    <button className="pill-inactive text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-50">Dance</button>
                </div>
            </section>

            <section className="bg-gray-50 py-16 px-8">
                <div className="max-w-4xl mx-auto flex items-center gap-16 mb-24">
                    <div className="w-80 h-64 rounded-2xl bg-gradient-to-br from-gray-900 via-purple-900 to-purple-600 flex-shrink-0 relative overflow-hidden shadow-xl">
                        <div className="absolute top-4 right-4 bg-white rounded-xl w-14 h-14 flex items-center justify-center shadow">
                            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4-4 4M3 12h18"/></svg>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Your calendar, reimagined.<br/>Introducing Aura.</h3>
                        <p className="text-gray-500 leading-relaxed">Aura is Chexaf&#39;s refreshed UI, bringing a sleek new look, faster load times, and calendar improvements that make scheduling easier than ever.</p>
                    </div>
                </div>

                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="font-serif-display text-5xl font-bold text-gray-900 mb-4">Hardware You Can Trust</h2>
                    <p className="text-gray-500 text-base">We offer all the hardware you need: cash drawers, stands, receipt printers, barcode scanners & credit card readers. Buy today and pay over time with Chexaf Capital.</p>
                </div>
            </section>

            <section className="py-10 px-8 bg-gray-50">
                <div className="max-w-screen-xl mx-auto relative">
                    <button className="absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 z-10">‹</button>
                    <div className="grid grid-cols-5 gap-5">
                        <div className="bg-white rounded-2xl p-6 flex flex-col">
                            <div className="h-44 flex items-center justify-center mb-4">
                                <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80" alt="QR Scanner" className="h-36 object-contain" />
                            </div>
                            <h4 className="font-bold text-gray-900 mb-1">QR Scanner</h4>
                            <p className="text-gray-500 text-sm mb-2">Simplify product checkout and inventory management</p>
                            <p className="font-bold text-gray-900 mb-2">$99</p>
                            <a href="#" className="text-primary-500 text-sm font-medium hover:underline">Discover QR Scanner →</a>
                        </div>
                        <div className="bg-white rounded-2xl p-6 flex flex-col">
                            <div className="h-44 flex items-center justify-center mb-4">
                                <img src="https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=200&q=80" alt="Printer" className="h-36 object-contain" />
                            </div>
                            <h4 className="font-bold text-gray-900 mb-1">Chexaf Printer</h4>
                            <p className="text-gray-500 text-sm mb-2">An essential part of your checkout</p>
                            <p className="font-bold text-gray-900 mb-2">$239</p>
                            <a href="#" className="text-primary-500 text-sm font-medium hover:underline">Discover Chexaf Printer →</a>
                        </div>
                        <div className="bg-white rounded-2xl p-6 flex flex-col">
                            <div className="h-44 flex items-center justify-center mb-4">
                                <img src="https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=200&q=80" alt="Cash Drawer" className="h-36 object-contain" />
                            </div>
                            <h4 className="font-bold text-gray-900 mb-1">Cash Drawer</h4>
                            <p className="text-gray-500 text-sm mb-2">Chexaf Cash Drawer — a perfect blend of durability and functionality</p>
                            <p className="font-bold text-gray-900 mb-2">$205</p>
                            <a href="#" className="text-primary-500 text-sm font-medium hover:underline">Discover Cash Drawer →</a>
                        </div>
                        <div className="bg-white rounded-2xl p-6 flex flex-col">
                            <div className="h-44 flex items-center justify-center mb-4">
                                <img src="https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=200&q=80" alt="PayPro" className="h-36 object-contain" />
                            </div>
                            <h4 className="font-bold text-gray-900 mb-1">PayPro</h4>
                            <p className="text-gray-500 text-sm mb-2">Fully integrated sleek & modern point of sales</p>
                            <p className="font-bold text-gray-900 mb-2">$380</p>
                            <a href="#" className="text-primary-500 text-sm font-medium hover:underline">Discover PayPro →</a>
                        </div>
                        <div className="bg-white rounded-2xl p-6 flex flex-col">
                            <div className="h-44 flex items-center justify-center mb-4">
                                <img src="https://images.unsplash.com/photo-1598128558393-70ff21433be0?w=200&q=80" alt="PayPro Duo" className="h-36 object-contain" />
                            </div>
                            <h4 className="font-bold text-gray-900 mb-1">PayPro Duo</h4>
                            <p className="text-gray-500 text-sm mb-2">An essential part of your checkout</p>
                            <p className="font-bold text-gray-900 mb-2">$750</p>
                            <a href="#" className="text-primary-500 text-sm font-medium hover:underline">Discover PayPro Duo →</a>
                        </div>
                    </div>
                    <button className="absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white shadow border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 z-10">›</button>
                </div>
            </section>

            <section className="py-16 px-8 text-center bg-white">
                <h2 className="text-4xl font-bold text-gray-900 mb-8">The Go-To Solution for Thriving Businesses</h2>
                <div className="grid grid-cols-4 gap-6 max-w-3xl mx-auto mb-16">
                    <div>
                        <p className="text-4xl font-extrabold text-primary-500">17 years</p>
                        <p className="text-sm text-gray-500 mt-1">In Business</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold text-primary-500">250K</p>
                        <p className="text-sm text-gray-500 mt-1">Professionals trusting us</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold text-primary-500">162M+</p>
                        <p className="text-sm text-gray-500 mt-1">Appointments made in 2024</p>
                    </div>
                    <div>
                        <p className="text-4xl font-extrabold text-primary-500">99.9%</p>
                        <p className="text-sm text-gray-500 mt-1">Uptime</p>
                    </div>
                </div>

                <div className="flex items-center gap-16 max-w-4xl mx-auto text-left">
                    <div className="relative flex-shrink-0 w-80">
                        <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=500&q=80" alt="Support agent" className="w-80 h-72 object-cover object-top rounded-2xl" />

                        <div className="absolute -top-6 -right-8 bg-white rounded-2xl shadow-xl p-5 w-60 text-sm text-gray-700 leading-relaxed">
                            <p className="italic mb-3">" I&#39;m blown away with the customer service and support team. They are all friendly and helpful when you call in.. I&#39;m so glad that I changed to Chexaf."</p>
                            <p className="text-primary-500 font-semibold text-sm">Steven B</p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Switching to Chexaf is easy with white-glove support</h3>
                        <p className="text-gray-500 leading-relaxed mb-5">The Chexaf team will handle the transfer of your client list, appointments, and more for FREE. Plus, Chexaf's dedicated Customer Support Team is available via live phone, chat & email to assist you 24/7.</p>
                        <a href="#" className="text-primary-500 font-semibold hover:underline">Start Free Trial ›</a>
                    </div>
                </div>
            </section>

            <section className="py-14 px-8 bg-white">
                <div className="flex border-b border-gray-200 max-w-3xl mx-auto mb-12 justify-center">
                    <button className="px-8 py-3 text-sm font-semibold tab-active">Client Experience</button>
                    <button className="px-8 py-3 text-sm font-medium tab-inactive">Run Your Business</button>
                    <button className="px-8 py-3 text-sm font-medium tab-inactive">Payments</button>
                    <button className="px-8 py-3 text-sm font-medium tab-inactive">Marketing & Branding</button>
                </div>

                <div className="max-w-screen-lg mx-auto flex items-start gap-12">
                    <div className="w-80 flex-shrink-0 relative">
                        <div className="bg-gray-100 rounded-3xl overflow-hidden w-72 h-[420px] relative shadow-xl">
                            <div className="absolute top-4 left-4 right-4 bg-white rounded-2xl shadow-md p-3 text-xs text-gray-700">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-primary-500 font-bold text-xs">Chexaf</span>
                                    <span className="text-gray-400 ml-auto">now</span>
                                </div>
                                Good news! Your appointment is scheduled for Friday, August 26.
                            </div>
                            <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&q=80" alt="Client" className="w-full h-full object-cover mt-16" />
                            <div className="absolute bottom-4 right-0 bg-white rounded-xl shadow-lg p-3 text-xs w-44">
                                <p className="font-bold text-gray-800 mb-2">Waitlist Customers</p>
                                <div className="space-y-1.5">
                                    <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-gray-300 flex-shrink-0"></div><div><p className="font-medium text-gray-800">Kristine Smith</p><p className="text-gray-400 text-[10px]">Notified 1 min ago</p></div></div>
                                    <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-gray-300 flex-shrink-0"></div><div><p className="font-medium text-gray-800">Greg Alfero</p><p className="text-gray-400 text-[10px]">12 min ago</p></div></div>
                                    <div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-gray-300 flex-shrink-0"></div><div><p className="font-medium text-gray-800">Alan Campos</p><p className="text-gray-400 text-[10px]">16 min ago</p></div></div>
                                </div>
                            </div>
                            <div className="absolute bottom-4 left-0 bg-white rounded-xl shadow-lg p-2 w-28 text-xs">
                                <div className="bg-gray-200 h-12 rounded-lg mb-1.5 overflow-hidden"><img src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=200&q=80" className="w-full h-full object-cover" alt="" /></div>
                                <p className="font-bold text-gray-800 text-[9px]">Daily Deal</p>
                                <p className="text-gray-600 text-[9px]">Palm Spa Studio • 4 mi</p>
                                <span className="bg-orange-500 text-white text-[8px] px-1 rounded">20% OFF</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1">
                        <h2 className="text-3xl font-bold text-gray-900 mb-3">Elevate Your Client's Booking Experience</h2>
                        <p className="text-gray-500 mb-8">Chexaf's all-in-one solution enables effortless booking, automated reminders, client management & more</p>
                        <div className="grid grid-cols-3 gap-6">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Marketplace</p>
                                    <p className="text-xs text-gray-500 mt-0.5">20+ million customers searching for businesses like yours</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Online Booking</p>
                                    <p className="text-xs text-gray-500 mt-0.5">Send clients to your Chexaf Page to book on any device</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Chexaf AI</p>
                                    <p className="text-xs text-gray-500 mt-0.5">A transformative tool designed to elevate your client experience</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Chexaf Connect</p>
                                    <p className="text-xs text-gray-500 mt-0.5">A custom messaging platform designed for better connections</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Forms</p>
                                    <p className="text-xs text-gray-500 mt-0.5">Create custom quizzes, forms, surveys & waivers</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Notifications</p>
                                    <p className="text-xs text-gray-500 mt-0.5">Automatically notify your clients with reminders</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Client Data</p>
                                    <p className="text-xs text-gray-500 mt-0.5">Track customer information and give rewards</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Live Stream</p>
                                    <p className="text-xs text-gray-500 mt-0.5">Live streaming classes and consultations from anywhere</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-gray-900">Mobile Apps</p>
                                    <p className="text-xs text-gray-500 mt-0.5">One app for your business and one for your customers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 px-8 bg-gray-50 flex items-center justify-center gap-20">
                <div className="text-left">
                    <h2 className="font-serif-display text-7xl font-bold text-gray-900 leading-tight">
                        Pricing<br/>that fits
                        <span className="relative inline-block">
        <span className="relative z-10">your</span>
        <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 120 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="60" cy="10" rx="58" ry="9" stroke="#c0392b" stroke-width="2.5" fill="none"/>
        </svg>
      </span><br/>business
                    </h2>
                </div>

                <div className="bg-white rounded-3xl shadow-xl p-8 w-80">
                    <div className="flex bg-gray-100 rounded-full p-1 mb-6">
                        <button className="flex-1 bg-gray-900 text-white rounded-full py-2 text-sm font-semibold">One Location</button>
                        <button className="flex-1 text-gray-600 rounded-full py-2 text-sm font-medium hover:text-gray-900">Multiple Locations</button>
                    </div>
                    <p className="text-gray-500 text-sm text-center mb-2">Here's what you'll pay:</p>
                    <p className="text-gray-400 text-center line-through text-sm mb-1">$30.00</p>
                    <div className="text-center mb-1">
                        <span className="text-gray-900 text-3xl font-bold">$</span>
                        <span className="text-gray-900 text-6xl font-extrabold">23.99</span>
                        <span className="text-gray-500 text-sm"> / month</span>
                    </div>
                    <p className="text-gray-400 text-xs text-center mb-6">1 bookable calendar</p>
                    <div className="flex gap-2 mb-6 flex-wrap justify-center">
                        <button className="pill-active text-sm font-semibold px-3 py-1.5 rounded-lg">Just Me</button>
                        <button className="pill-inactive text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50">2</button>
                        <button className="pill-inactive text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50">3</button>
                        <button className="pill-inactive text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50">4</button>
                        <button className="pill-inactive text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50">5</button>
                        <button className="pill-inactive text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50">6</button>
                        <button className="pill-inactive text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-gray-50">7+</button>
                    </div>
                    <button className="w-full bg-primary-500 hover:bg-primary-600 transition text-white font-semibold py-3.5 rounded-full mb-4">Start Free Trial</button>
                    <a href="#" className="block text-center text-blue-500 hover:underline text-sm">Contact Sales ›</a>
                </div>
            </section>

            <section className="py-16 px-8 text-center bg-white overflow-hidden">
                <h2 className="text-4xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-2">
                    Made With
                    <svg className="w-7 h-7 text-primary-400" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                    mysite
                </h2>
                <p className="text-gray-500 max-w-xl mx-auto mb-4">Mysite's intuitive drag-and-drop builder lets you create a custom booking website that automatically connects with your Chexaf account while perfectly reflecting your brand.</p>
                <a href="#" className="text-primary-500 font-semibold hover:underline">Try Now →</a>

                <div className="mt-10 overflow-hidden">
                    <div className="grid grid-cols-7 gap-3 mb-3">
                        <div className="rounded-xl overflow-hidden h-48 bg-purple-700"><img src="https://images.unsplash.com/photo-1540474628566-6e3f1c3e2a39?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-gray-100"><img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-amber-50"><img src="https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-purple-600"><img src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-gray-900"><img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&q=80" alt="" className="w-full h-full object-cover opacity-60" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-stone-100"><img src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-rose-50"><img src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                    </div>
                    <div className="grid grid-cols-7 gap-3">
                        <div className="rounded-xl overflow-hidden h-48 bg-sky-50"><img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-amber-700"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" alt="" className="w-full h-full object-cover opacity-60" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-primary-600"><img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-gray-900"><img src="https://images.unsplash.com/photo-1546961342-ea5f60a193b3?w=300&q=80" alt="" className="w-full h-full object-cover opacity-60" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-emerald-800"><img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-stone-200"><img src="https://images.unsplash.com/photo-1519824145371-296894a0daa9?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                        <div className="rounded-xl overflow-hidden h-48 bg-rose-100"><img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=300&q=80" alt="" className="w-full h-full object-cover opacity-80" /></div>
                    </div>
                </div>
            </section>

            <section className="py-16 px-8 bg-white">
                <div className="max-w-screen-lg mx-auto flex items-center gap-16 mb-16">
                    <div className="flex-shrink-0 w-80 relative">
                        <div className="flex items-start gap-3 mb-4">
                            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                                <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=100&q=80" alt="" className="w-full h-full object-cover" />
                            </div>
                            <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-none px-4 py-3 text-sm text-gray-800 shadow-sm max-w-[200px]">
                                Hi, do you have availability today?
                            </div>
                        </div>
                        <div className="flex items-end gap-3 justify-end mb-1">
                            <div className="bg-blue-500 text-white rounded-2xl rounded-br-none px-4 py-3 text-sm max-w-[220px]">
                                Here are our next available appointments....
                            </div>
                            <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
                                <svg className="w-8 h-8 text-purple-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5L12 2zm6 10l.75 2.25L21 15l-2.25.75L18 18l-.75-2.25L15 15l2.25-.75L18 12zM5 14l.5 1.5L7 16l-1.5.5L5 18l-.5-1.5L3 16l1.5-.5L5 14z"/></svg>
                            </div>
                        </div>
                        <p className="text-xs text-gray-400 text-right">Chexaf AI</p>
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Chexaf AI</p>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Your New Virtual Assistant: Chexaf AI</h2>
                        <p className="text-gray-500 leading-relaxed">Do what you love and let Chexaf AI handle the rest! Whether it's booking appointments or recommending the perfect service, Chexaf AI has your back. Fully integrated with your Chexaf account, it works just the way you do—understanding your business and wowing your clients.</p>
                    </div>
                </div>

                <div className="max-w-screen-lg mx-auto flex gap-8 items-start">
                    <div className="w-64 flex-shrink-0">
                        <p className="text-primary-500 font-bold text-xs uppercase tracking-widest mb-3">Testimonials</p>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Supporting Businesses with Innovative Tools Built for Success</h3>
                        <p className="text-gray-500 text-sm mb-4">Chexaf delivers 300+ customer-nominated enhancements every year</p>
                        <a href="#" className="text-primary-500 text-xs font-bold uppercase tracking-wide flex items-center gap-2">
                            <span>▶</span> See what our service providers have to say
                        </a>
                        <div className="flex gap-2 mt-6">
                            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50">‹</button>
                            <button className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50">›</button>
                        </div>
                    </div>

                    <div className="flex-1 grid grid-cols-2 gap-5">
                        <div className="border border-gray-200 rounded-2xl p-6">
                            <p className="text-gray-700 text-sm leading-relaxed mb-4">"...recommend Chexaf to other...easy it is to use. <strong>Chexaf</strong> ...HIPAA compliant."</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80" alt="" className="w-full h-full object-cover" /></div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-800">Manuel</p>
                                    <p className="text-xs text-gray-500">Los Angeles, CA</p>
                                    <p className="text-xs text-gray-500">La Belle Vie MedSpa</p>
                                </div>
                            </div>
                        </div>
                        <div className="border border-gray-200 rounded-2xl p-6">
                            <p className="text-gray-700 text-sm leading-relaxed mb-4">"Chexaf provides an all-in-one solution that caters to all my business needs, including scheduling, point-of-sale, inventory, and payroll."</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden"><img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80" alt="" className="w-full h-full object-cover" /></div>
                                <div>
                                    <p className="font-semibold text-sm text-gray-800">Daniell Fahnhorst</p>
                                    <p className="text-xs text-gray-500">Med Spa in Livermore, CA</p>
                                    <p className="text-xs text-gray-500">Owner, LIV Beauty</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 px-8 bg-gray-50">
                <div className="max-w-screen-lg mx-auto flex items-center gap-16">
                    <div className="w-96 flex-shrink-0">
                        <img src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80" alt="Salon booth renter" className="w-full h-80 object-cover rounded-2xl" />
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-3">Salon Software for Booth Renters</p>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Independent doesn't mean invisible—freelancers get discoveprimary here</h2>
                        <p className="text-gray-500 leading-relaxed mb-6">Book, earn, and grow, all without giving up control of your clients, schedule, or earnings. Manage your own calendar with 24/7 booking, confirmations, and reminders.</p>
                        <a href="#" className="text-primary-500 font-semibold hover:underline">Learn more about booth renter capabilities →</a>
                    </div>
                </div>
            </section>

            <section className="bg-gray-950 py-28 px-8 text-center">
                <h2 className="text-7xl font-bold leading-tight mb-10">
                    <span className="bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">Transform</span>
                    <span className="text-white"> the way</span><br/>
                    <span className="text-white">you work</span>
                </h2>
                <button className="bg-primary-500 hover:bg-primary-600 transition text-white font-semibold text-base px-10 py-4 rounded-full">Start Free Trial</button>
            </section>
            <Footer />
        </>
    );
}

export default ProPage;