"use client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import {User, Users, Bell, Bookmark, Star, Calendar, Package, Gift, Award, CreditCard, Wallet, GiftIcon, FileText} from "lucide-react";
import { useState } from "react";
import {Require} from "@/lib/auth/specific/customer";

const LEFT_NAV = [
    { section: 'Account', items: [
            { label: 'My Profile', icon: User, href: '/myaccount/profile', active: true },
            { label: 'Family & Friends', icon: Users, href: '/myaccount/familyfriends' },
            { label: 'Notification Settings', icon: Bell, href: '/myaccount/notification' },
            { label: 'Bookmarks', icon: Bookmark, href: '/myaccount/bookmarks' },
            { label: 'Reviews', icon: Star, href: '/myaccount/reviews' },
        ]},
    { section: 'Purchases', items: [
            { label: 'Appointments', icon: Calendar, href: '/myaccount/appointments' },
            { label: 'Products', icon: Package, href: '/myaccount/products' },
            { label: 'Packages', icon: Gift, href: '/myaccount/packages' },
            { label: 'Memberships', icon: Award, href: '/myaccount/memberships' },
        ]},
    { section: 'Payments', items: [
            { label: 'Payment Methods', icon: CreditCard, href: '/myaccount/paymentmethods' },
            { label: 'Buy Now, Pay Later', icon: Wallet, href: '/myaccount/paylater' },
            { label: 'Points', icon: Award, href: '/myaccount/points' },
            { label: 'Gift Cards', icon: GiftIcon, href: '/myaccount/gift' },
            { label: 'Invoices', icon: FileText, href: '/myaccount/invoices' },
        ]},
];

const MyAccountLayout = ({children}) => {
    const [activeNav, setActiveNav] = useState('My Profile');
    return (
        <Require redirectTo="/login">
            <Header search={true}/>

            <div className="flex min-h-[calc(100vh-56px)] bg-gray-50">

                {/* ── Left Sidebar ── */}
                <aside className="w-52 flex-shrink-0 bg-gray-900 text-white">
                    {LEFT_NAV.map(({ section, items }) => (
                        <div key={section}>
                            <p className="px-5 pt-5 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">{section}</p>
                            {items.map(({ label, icon: Icon, href }) => (
                                <Link
                                    key={label}
                                    href={href}
                                    onClick={() => setActiveNav(label)}
                                    className={`flex items-center gap-3 px-5 py-2.5 text-sm transition ${
                                        activeNav === label
                                            ? 'bg-gray-700 text-white'
                                            : 'text-gray-300 hover:bg-gray-800'
                                    }`}
                                >
                                    <Icon className="w-4 h-4 flex-shrink-0" />
                                    {label}
                                </Link>
                            ))}
                        </div>
                    ))}
                </aside>

                {/* ── Main Content ── */}
                <main className="flex-1 bg-white text-gray-800 overflow-y-auto">
                    {children}
                    <Footer />
                </main>
            </div>
        </Require>
    );
}
export default MyAccountLayout;