"use client";
import { LIVE_STREAM_CLASSES } from "@/mockup-data/services";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import {Swiper, SwiperSlide} from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import {Accordion} from "@/components/ui/Accordion/Accordion2";

// ── City Services Data ────────────────────────────────────────────────────
const SERVICES = [
    "Hair", "Nail", "Barber", "Waxing", "Sugaring", "Tanning",
    "Lash", "Threading", "Microblading", "Spa", "Massage",
    "Cryotherapy", "Gym", "Pilates", "Yoga", "Personal Trainer",
];

const CITIES = [
    { id: "new-york",      name: "New York" },
    { id: "los-angeles",   name: "Los Angeles", defaultOpen: true },
    { id: "san-francisco", name: "San Francisco" },
    { id: "seattle",       name: "Seattle" },
    { id: "boston",        name: "Boston" },
    { id: "phoenix",       name: "Phoenix" },
    { id: "chicago",       name: "Chicago" },
    { id: "atlanta",       name: "Atlanta" },
    { id: "dallas",        name: "Dallas" },
    { id: "indianapolis",  name: "Indianapolis" },
    { id: "minneapolis",   name: "Minneapolis" },
    { id: "denver",        name: "Denver" },
    { id: "charlotte",     name: "Charlotte" },
    { id: "houston",       name: "Houston" },
    { id: "portland",      name: "Portland" },
    { id: "philadelphia",  name: "Philadelphia" },
    { id: "san-jose",      name: "San Jose" },
    { id: "columbus",      name: "Columbus" },
    { id: "detroit",       name: "Detroit" },
];

const ServiceLinks = ({ city, services }) => {
    return (
        <div className="flex flex-col gap-1.5 pt-0.5">
            {services.map((service) => (
                <button
                    key={service}
                    type="button"
                    className="text-left text-sm text-blue-500 hover:text-blue-700 hover:underline transition-colors w-fit focus:outline-none"
                >
                    {service}
                </button>
            ))}
        </div>
    );
}

const NearbyCities = () => {

    // Build accordion items per city
    const accordionItems = CITIES.map((city) => ({
        id: city.id,
        defaultOpen: city.defaultOpen ?? false,
        title: city.name,
        content: <ServiceLinks city={city} services={SERVICES}  />,
    }));

    // Split items into `columns` equal columns
    const colSize = Math.ceil(accordionItems.length / 4);
    const cols = Array.from({ length: 4 }, (_, i) =>
        accordionItems.slice(i * colSize, i * colSize + colSize)
    );
    return (
        <section className={'pb-10'}>
            <div className={'flex items-center gap-4 py-4'}>
                <h2 className={'text-3xl font-medium'}>Find a Service in a City Near You</h2>
            </div>

            <div className="grid grid-cols-4 gap-y-5 gap-x-4">
                {cols.map((colItems, ci) => (
                    <Accordion
                        key={ci}
                        items={colItems}
                        multi
                        bordered={false}
                        flush
                        className="divide-y divide-gray-200"
                    />
                ))}
            </div>
        </section>
    );
};


export default NearbyCities;