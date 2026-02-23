"use client";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {useState} from "react";
import {GoogleMap, Marker, useLoadScript} from "@react-google-maps/api";
import {Navigation, Share2} from "lucide-react";
import StarRating from "@/components/ui/StarRating";
import {DEAL} from "@/mockup-data/services";
import ShareModal from "@/components/modals/ShareModal";
import ServiceCard from "@/components/ui/ServiceCard";
import {usePathname} from "next/navigation";

const map_api = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const DealItemPage = () => {
    const [shareOpen, setShareOpen] = useState(false);
    const [selectedService, setSelectedService] = useState('');
    const [date, setDate] = useState(() => {
        const d = new Date();
        return d.toISOString().split('T')[0];
    });
    const pathname = usePathname();

    const formatDate = (iso) => {
        const d = new Date(iso);
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const SERVICES = ['Hair Extensions', 'Balayage', 'Blowout', 'Color Correction'];

    return (
        <main className={'bg-white'}>
            <Header search={true} />

            <div className="max-w-7xl mx-auto px-4 py-8 flex gap-10">
                {/* ── LEFT / MAIN CONTENT ── */}
                <div className="flex-1 min-w-0">
                    {/* Hero image */}
                    <div className="relative w-full mb-6 rounded-sm overflow-hidden">
                        <img
                            src={DEAL.image}
                            alt={DEAL.title}
                            className="w-full object-cover max-h-[400px]"
                        />
                        <div className="absolute bottom-3 right-3 bg-gray-800/90 text-white text-sm font-bold px-3 py-1">
                            {DEAL.discount}
                        </div>
                    </div>

                    {/* Title block */}
                    <h1 className="text-2xl font-bold text-gray-900 mb-1">{DEAL.title}</h1>
                    <div className="flex items-center gap-3 mb-2">
                        <a href="#" className="text-blue-500 hover:underline text-sm font-medium">{DEAL.business}</a>
                        <span className="flex items-center gap-1 text-sm text-gray-500">
                            <Navigation className="w-3.5 h-3.5" /> {DEAL.distance}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 mb-6">
                        <StarRating rating={DEAL.rating} />
                        <span className="text-sm text-gray-600">{DEAL.rating} ({DEAL.reviews} Review)</span>
                    </div>

                    {/* Valid */}
                    <div className="mb-6">
                        <p className="text-base font-semibold text-gray-800">Valid: {DEAL.validFrom}</p>
                    </div>

                    {/* Highlights */}
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-2">Highlights</h2>
                        <p className="text-sm text-gray-600 leading-relaxed">{DEAL.highlights}</p>
                    </div>

                    {/* Fine Print */}
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-2">Fine Print</h2>
                        <a href={DEAL.finePrint} className="text-sm text-blue-500 break-all hover:underline" target="_blank" rel="noopener noreferrer">
                            {DEAL.finePrint}
                        </a>
                    </div>

                    {/* About */}
                    <div className="mb-6">
                        <h2 className="text-lg font-bold text-gray-900 mb-2">About {DEAL.business}</h2>
                        <p className="text-sm text-gray-600 leading-relaxed">{DEAL.about}</p>
                    </div>

                    {/* Map */}
                    <MapSection lat={DEAL.lat} lng={DEAL.lng} address={DEAL.address} business={DEAL.business} />
                </div>

                {/* ── RIGHT SIDEBAR ── */}
                <div className="w-[300px] flex-shrink-0">
                    <div className="sticky top-20">
                        {/* Booking widget */}
                        <div className="border border-gray-200 rounded-sm p-4 mb-4">
                            {/* Service dropdown */}
                            <div className="relative mb-3">
                                <select
                                    value={selectedService}
                                    onChange={(e) => setSelectedService(e.target.value)}
                                    className="w-full border border-gray-300 rounded-sm px-3 py-2.5 text-sm text-gray-500 appearance-none focus:outline-none focus:ring-1 focus:ring-gray-400 bg-white"
                                >
                                    <option value="">Select Service</option>
                                    {SERVICES.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">▼</div>
                            </div>

                            {/* Date picker */}
                            <div className="relative mb-4">
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="w-full border border-gray-300 rounded-sm px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-gray-400"
                                />
                            </div>

                            {/* Book button */}
                            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-sm transition text-sm tracking-wide">
                                Book Now
                            </button>
                        </div>

                        {/* Share button */}
                        <button onClick={() => setShareOpen(true)} className="flex items-center gap-2 border border-gray-300 rounded-sm px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition mb-8">
                            <Share2 className="w-4 h-4" /> Share
                        </button>

                        {/* More deals */}
                        <div className={'text-gray-800'}>
                            <p className="text-sm font-semibold text-gray-800 mb-3">More great deals in San Francisco:</p>
                            {DEAL.services.map((s, i) => (
                                <ServiceCard key={i} item={s} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
            <ShareModal
                isOpen={shareOpen}
                onClose={() => setShareOpen(false)}
                url={pathname}
                title="Cherry payment plans"
            />
        </main>
    );
};

const MapSection = ({ lat, lng, address, business }) => {
    const { isLoaded } = useLoadScript({ googleMapsApiKey: map_api });
    const position = { lat, lng };

    return (
        <div className="mt-8">
            <div className="w-full h-60 rounded-sm overflow-hidden border border-gray-200">
                {isLoaded ? (
                    <GoogleMap
                        mapContainerStyle={{ width: '100%', height: '100%' }}
                        center={position}
                        zoom={15}
                        options={{ mapTypeControl: false, streetViewControl: false, fullscreenControl: false, zoomControl: false }}
                    >
                        <Marker position={position} />
                    </GoogleMap>
                ) : (
                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-sm text-gray-400">
                        Loading map…
                    </div>
                )}
            </div>
            <div className="mt-3 flex items-start gap-2 text-sm text-gray-700">
                <Navigation className="w-4 h-4 mt-0.5 text-gray-500 flex-shrink-0" />
                <div>
                    <p className="font-medium">{business}</p>
                    <p className="text-gray-500">{address}</p>
                </div>
            </div>
        </div>
    );
};

export default DealItemPage;