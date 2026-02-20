"use client";
import Image from "next/image";
import Link from "next/link";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import {useState} from "react";
import {Search} from "lucide-react";
import {BANNER_SLIDES} from "@/mockup-data/banner";

const HeroBanner = () => {
    const [activeIndex, setActiveIndex] = useState(0);



    return (
        <div className={"w-full h-[338px] sm:h-[440px] relative"}>
            <Swiper
                className={"w-full h-full bg-black opacity-80"}
                modules={[Autoplay, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                slidesPerView={1}
                loop={true}
                loopAdditionalSlides={1}
                autoplay={{
                    delay: 2000,
                    disableOnInteraction: false,
                }}
                speed={800}
                onSlideChange={(swiper) =>
                    setActiveIndex(swiper.realIndex)
                }
            >
                {BANNER_SLIDES.map((slide, index) => (
                    <SwiperSlide key={index} className={'w-full h-full'}>
                        <div
                            className="bg-cover bg-center w-full h-full"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        ></div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className="absolute top-0 left-0 z-10 w-full h-full flex items-center justify-center">
                <div className="text-white text-left">
                    <h1 className="text-white text-5xl font-semibold">
                        Book your&nbsp;
                        <span className="transition-all duration-500">
                            {BANNER_SLIDES[activeIndex].title}
                        </span>
                    </h1>
                    <div className={'form flex justify-center items-center rounded-lg bg-white text-black mt-8'}>
                        <div className={'relative w-full px-3 py-3 rounded-none rounded-l-lg border border-gray-300 outline-none'}>
                            <input name={'business'} type="text" placeholder="Business Name or Location" className={'w-full pl-8 rounded-none rounded-r-lg border-none outline-none'}/>
                            <Search className={'absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500'} />
                        </div>
                        <div className={'relative w-full px-4 py-3 rounded-none border border-gray-300 outline-none'}>
                            <input name={'service'} type="text" placeholder="Search Services and Classes" className={'w-full pl-8 rounded-none rounded-r-lg border-none outline-none'}/>
                            <Search className={'absolute top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500'} />
                        </div>
                        <div className={'relative w-full px-4 py-3 rounded-none border border-gray-300 outline-none'}>
                            <input name={'date'} type="datetime" placeholder="Anytime" className={'w-full rounded-none rounded-r-lg border-none outline-none'}/>
                        </div>
                        <button type={'button'} className={'w-fit px-8 py-3 rounded-none rounded-r-lg border-none bg-primary-500 hover:bg-primary-600 text-white cursor-pointer'}>Search</button>
                    </div>
                    <div className={'flex justify-left items-center rounded-lg gap-4 text-white mt-8'}>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Haircut and Style</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Hair Color</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Barber</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Spa</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Nail</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Yoga</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Weight Loss</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Massage</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>Pilates</div>
                        <div className={'px-4 py-2 text-sm rounded-full border border-white bg-black/10 hover:bg-black/30 cursor-pointer transition-all duration-300'}>More ...</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default HeroBanner;