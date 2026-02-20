"use client";
import { LIVE_STREAM_CLASSES } from "@/mockup-data/services";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";

const LiveStreamClasses = () => {
    return (
        <section className="pb-10">
            <div className={'flex items-center gap-4 py-4'}>
                <h2 className={'text-3xl font-medium'}>Live Stream Classes</h2>
                <Link className={'px-2 py-1 flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600 hover:bg-blue-50'} href={'/'}>
                    See all <ChevronRight className={'w-4 h-4'} />
                </Link>
            </div>

            <Swiper className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
                    modules={[Autoplay]}
                    slidesPerView={4.75}
                    spaceBetween={20}
                    loop={false}
                    autoPlay={{
                        delay: 2000,
                        disableOnInteraction: false,
                    }}
                    speed={800}>
                {LIVE_STREAM_CLASSES.map((classItem, index) => (
                    <SwiperSlide key={index}>
                        <div className="min-w-[260px] border border-gray-200 rounded-lg p-4 flex flex-col gap-3 flex-shrink-0">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-700">{classItem.time}</span>
                                <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-0.5 rounded-full">
                                    {classItem.duration}
                                </span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className={"w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"}>
                                    <Image className={"rounded-full"} src={'https://ui-avatars.com/api/?background=random&name=' + classItem.title} alt={"Avatar of " + classItem.title} unoptimized width={40} height={40} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold leading-tight">{classItem.title}</p>
                                    <p className="text-sm text-gray-500">{classItem.instructor}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 mt-1">
                                <button className="border border-gray-300 text-sm font-medium px-4 py-1.5 rounded hover:bg-gray-50 transition">
                                    Sign Up
                                </button>
                                <span className="text-sm font-medium">{classItem.price}</span>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};

export default LiveStreamClasses;