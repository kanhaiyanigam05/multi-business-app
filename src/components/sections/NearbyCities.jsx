"use client";
import { LIVE_STREAM_CLASSES } from "@/mockup-data/services";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";

const NearbyCities = () => {
    return (
        <section className={'pb-10'}>
            <div className={'flex items-center gap-4 py-4'}>
                <h2 className={'text-3xl font-medium'}>Find a Service in a City Near You</h2>
            </div>

            <div className="grid grid-cols-4 gap-y-5">
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    New York
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Los Angeles
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Indianapolis
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Portland
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>

                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    San Francisco
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Seattle
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Minneapolis
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Philadelphia
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>

                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Chicago
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Boston
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Denver
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    San Jose
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>

                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Atlanta
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Phoenix
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Charlotte
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Columbus
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>

                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Dallas
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Miami
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Houston
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                <button className="flex items-center justify-between text-left text-base font-medium pr-8 hover:text-teal-600 transition group">
                    Detroit
                    <svg className="w-4 h-4 text-gray-400 group-hover:text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
            </div>
        </section>
    );
};

export default NearbyCities;