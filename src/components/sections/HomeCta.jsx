import {DAILY_DEALS} from "@/mockup-data/services";
import Link from "next/link";
import {ChevronRight, Locate, MapIcon, MapPin, Star, Tag} from "lucide-react";
import Image from "next/image";
import StarRating from "@/components/ui/StarRating";

const HomeCta = () => {

    return (
        <section className="w-full bg-gray-100 rounded-lg overflow-hidden flex items-stretch max-h-80">
            <div className="flex-1 flex flex-col justify-center px-14 py-14">
                <h2 className="text-4xl font-bold text-gray-900 leading-tight max-w-lg mb-3">
                    Are you a business? Join Vagaro and get more bookings.
                </h2>
                <p className="text-base text-gray-600 mb-8">
                    Create an account for free to see why 220,000 professionals trust us.
                </p>
                <div>
                    <button className="bg-primary-500 hover:bg-primary-600 transition text-white text-sm font-semibold px-5 py-3 rounded cursor-pointer">
                        Try Vagaro for Business
                    </button>
                </div>
            </div>

            <div className=" flex-shrink-0 relative overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=80"
                    alt="Business professional at a salon"
                    className="w-full h-full object-cover object-center"
                />
            </div>
        </section>
    );
}

export default HomeCta;