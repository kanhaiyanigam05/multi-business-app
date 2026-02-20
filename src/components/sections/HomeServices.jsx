import {SERVICES_HOME} from "@/mockup-data/services";
import Link from "next/link";
import {ChevronRight, Locate, MapIcon, MapPin, Star, Tag} from "lucide-react";
import Image from "next/image";
import StarRating from "@/components/ui/StarRating";
import ServiceCard from "@/components/ui/ServiceCard";

const HomeServices = () => {

    return (
        <section className={'pb-10'}>
            <div className={'flex items-center gap-4 py-4'}>
                <h2 className={'text-3xl font-medium'}>Popular in San Francisco, CA</h2>
                <Link className={'px-2 py-1 flex items-center gap-2 text-sm text-blue-500 hover:text-blue-600 hover:bg-blue-50'} href={'/'}>See all <ChevronRight className={'w-4 h-4'} /></Link>
            </div>
            <div className={'grid grid-cols-6 gap-4'}>
                {SERVICES_HOME.map((service, index) => (
                    <ServiceCard key={index} item={service} />
                ))}
            </div>
        </section>
    );
}

export default HomeServices;