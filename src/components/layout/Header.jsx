"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import {User, Users, Bell, Bookmark, Star, Calendar, Package, Gift, CreditCard, Wallet, Award, GiftIcon, FileText, LogOut, ChevronRight} from "lucide-react";

const NAV_ITEMS = [
    { label: 'My Profile', icon: User, href: '/myaccount/profile', active: true },
    { label: 'Family & Friends', icon: Users, href: '/myaccount/familyfriends' },
    { label: 'Notification Settings', icon: Bell, href: '/myaccount/notification' },
    { label: 'Bookmarks', icon: Bookmark, href: '/myaccount/bookmarks' },
    { label: 'Reviews', icon: Star, href: '/myaccount/reviews' },
    { label: 'Appointments', icon: Calendar, href: '/myaccount/appointments' },
    { label: 'Products', icon: Package, href: '/myaccount/products' },
    { label: 'Packages', icon: Gift, href: '/myaccount/packages' },
    { label: 'Memberships', icon: Award, href: '/myaccount/memberships' },
    { label: 'Payment Methods', icon: CreditCard, href: '/myaccount/paymentmethods' },
    { label: 'Buy Now, Pay Later', icon: Wallet, href: '/myaccount/paylater' },
    { label: 'Points', icon: Award, href: '/myaccount/points' },
    { label: 'Gift Cards', icon: GiftIcon, href: '/myaccount/gift' },
    { label: 'Invoices', icon: FileText, href: '/myaccount/invoices' },
    { label: "Log Out", icon: LogOut, href: "/login",  danger: true },
];

const Header = ({ search = false }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const leaveTimer = useRef(null);

    const handleSidebarOpen = () => {
        setSidebarOpen(true);
    }

    return (
        <>
            <header className="sticky top-0 z-50 flex justify-between items-center px-8 py-2 bg-white shadow-sm">
                <div className="flex gap-x-4 items-center">
                    <Link href="/">
                        <Image src="/images/logo/logo.png" width={120} height={50} alt="Logo" />
                    </Link>
                    {search && (
                        <div className="flex items-center border border-gray-300 rounded-md px-3 py-1.5 gap-2 flex-1 max-w-xs">
                            <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input type="text" placeholder="San Francisco, CA, United States" className="text-sm text-gray-700 outline-none bg-transparent w-full" />
                        </div>
                    )}
                </div>

                <div className="flex gap-x-2 items-center">
                    <Link className="px-3 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-sm text-sm font-semibold transition-all duration-200" href="/pro">For Business</Link>
                    <Link className="px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200" href="/deals">Daily Deals</Link>
                    {/*<Link className="px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200" href="/">Professionals</Link>*/}
                    {/*<Link className="px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200" href="/">Gallery</Link>*/}
                    <Link className="px-3 py-2 text-black rounded-sm text-sm font-semibold transition-all duration-200" href="/login">Login</Link>

                    {/* Avatar — hover trigger */}
                    <div
                        className="relative px-2 py-1 cursor-pointer"
                        onClick={handleSidebarOpen}
                    >
                        <Image
                            src="https://ui-avatars.com/api/?background=000&color=fff&name=Admin"
                            width={36}
                            height={36}
                            alt="Avatar"
                            className="rounded-full"
                        />
                    </div>
                </div>
            </header>

            {/* Right Sidebar */}
            <div
                className={`fixed top-0 right-0 h-full w-64 bg-white shadow-2xl z-[200] border-l border-gray-100 transition-transform duration-300 ease-in-out ${
                    sidebarOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {/* User info */}
                <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-100">
                    <Image
                        src="https://ui-avatars.com/api/?background=000&color=fff&name=Admin"
                        width={40}
                        height={40}
                        alt="Avatar"
                        className="rounded-full flex-shrink-0"
                    />
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">Himanshu Singh</p>
                        <p className="text-xs text-gray-400 truncate">himanshuegss096@gmail.com</p>
                    </div>
                </div>

                {/* Nav items */}
                <nav className="overflow-y-auto h-[calc(100%-80px)] py-2">
                    {NAV_ITEMS.map(({ label, icon: Icon, href, danger }) => (
                        <Link
                            key={label}
                            href={href}
                            className={`flex items-center gap-3 px-5 py-2.5 text-sm transition hover:bg-gray-50 group ${
                                danger ? 'text-red-500 hover:bg-red-50' : 'text-gray-700'
                            }`}
                        >
                            <Icon className={`w-4 h-4 flex-shrink-0 ${danger ? 'text-red-400' : 'text-gray-400 group-hover:text-gray-600'}`} />
                            <span className="flex-1">{label}</span>
                            {!danger && <ChevronRight className="w-3.5 h-3.5 text-gray-300 opacity-0 group-hover:opacity-100 transition" />}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-[199] bg-black/25"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </>
    );
};

export default Header;