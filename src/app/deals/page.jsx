'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Footer from '@/components/layout/Footer';
import {
    GoogleMap,
    Marker,
    InfoWindow,
    OverlayView,
    useLoadScript,
} from '@react-google-maps/api';
import {MapPin} from "lucide-react";
import {DEALS_HOME} from "@/mockup-data/services";
import ServiceCard from "@/components/ui/ServiceCard";
import Header from "@/components/layout/Header";

const map_api = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

const containerStyle = {
    width: '100%',
    height: '100%',
};

const center = {
    lat: 37.7749,
    lng: -122.4194,
};

const DealsPage = () => {
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: map_api,
    });

    const [mapRef, setMapRef] = useState(null);
    const [selectedDeal, setSelectedDeal] = useState(null);
    const cardRefs = useRef({});
    const leftPanelRef = useRef(null);


    const highlightPin = (deal) => {
        setSelectedDeal(deal);

        if (mapRef) {
            mapRef.panTo({ lat, lng });
            mapRef.setZoom(14);
        }
    };
    const handleMarkerClick = (deal) => {
        setSelectedDeal(deal);

        const container = leftPanelRef.current;
        const card = cardRefs.current[deal.id];

        if (container && card) {
            const containerTop = container.getBoundingClientRect().top;
            const cardTop = card.getBoundingClientRect().top;
            const offset = cardTop - containerTop + container.scrollTop;

            container.scrollTo({
                top: offset - container.clientHeight / 2 + card.clientHeight / 2,
                behavior: 'smooth',
            });
        }
    };

    return (
        <main className={'flex flex-col min-h-screen bg-gray-50 text-gray-700'}>
            <Header search={true} />
            <div className="border-b border-gray-200 px-6 py-2.5 flex items-center gap-3 bg-white z-40">
                <button className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-1.5 text-sm font-medium hover:bg-gray-50 transition">
                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/></svg>
                    Filters
                </button>
                <button className="border border-gray-300 rounded-md p-1.5 hover:bg-gray-50 transition">
                    <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24"><path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/></svg>
                </button>
            </div>

            <div className="flex bg-white h-[calc(100vh-56px)] text-gray-800">
                {/* LEFT PANEL */}
                <div ref={leftPanelRef} className="w-[46%] flex-shrink-0 px-6 py-5 overflow-y-auto">
                    <h1 className="text-lg font-bold text-gray-900 mb-1">Great Deals in San Francisco, CA</h1>
                    <p className="text-sm text-gray-500 mb-4 leading-relaxed">Great beauty and fitness coupons, discounts, and offers from the best in the industry. Book an appointment below, quickly and easily in San Francisco, CA</p>

                    <div className="flex items-center justify-between mb-5">
                        <p className="text-sm text-gray-600">
                            343 daily deals available in <a href="#" className="text-blue-500 hover:underline">San Francisco, CA</a>
                        </p>
                        <button className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-gray-900">
                            Sort
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                        </button>
                    </div>


                    <div className="grid grid-cols-2 gap-4">
                        {DEALS_HOME.map((deal, index) => (
                            <ServiceCard item={deal} key={index} ref={(e) => (cardRefs.current[deal.id] = e)} onClick={() => highlightPin(deal)} />
                        ))}
                    </div>
                </div>

                {/* RIGHT MAP PANEL */}
                <div className="flex-1">
                    {!isLoaded || loadError ? (
                        <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                            <p className="text-gray-500 text-sm">
                                Unable to load Google Maps
                            </p>
                        </div>
                    ) : (
                        <GoogleMap
                            mapContainerStyle={containerStyle}
                            center={center}
                            zoom={12}
                            onLoad={(map) => setMapRef(map)}
                            options={{
                                mapTypeControl: false,
                                streetViewControl: false,
                                fullscreenControl: true,
                            }}
                        >
                            {DEALS_HOME.map((deal, index) => (
                                <Marker
                                    key={index}
                                    position={{ lat: deal.lat, lng: deal.lng }}
                                    onClick={() => handleMarkerClick(deal)}
                                    icon={{
                                        path: google.maps.SymbolPath.CIRCLE,
                                        scale: 10,
                                        fillColor: '#c0392b',
                                        fillOpacity: 1,
                                        strokeColor: '#fff',
                                        strokeWeight: 2,
                                    }}
                                />
                            ))}
                            {selectedDeal && (
                                <OverlayView
                                    position={{ lat: selectedDeal.lat, lng: selectedDeal.lng }}
                                    mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
                                >
                                    <div className="relative w-[220px] bg-white rounded-xl shadow-xl overflow-hidden">

                                        {/* Image */}
                                        <div className="relative">
                                            <Image
                                                src={selectedDeal.image}
                                                alt={selectedDeal.title}
                                                width={220}
                                                height={140}
                                                className="w-full h-36 object-cover"
                                            />

                                            {/* Discount Badge */}
                                            <div className="absolute top-2 right-2 bg-black/80 text-white text-xs font-bold px-3 py-1 rounded">
                                                {selectedDeal.discount}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-3">
                                            <p className="font-semibold text-sm text-gray-900 truncate">
                                                {selectedDeal.title}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                <MapPin className={'w-4 h-4'} /> {selectedDeal.distance}
                                            </p>
                                        </div>

                                        {/* Arrow */}
                                        <div className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 shadow-md"></div>
                                    </div>
                                </OverlayView>
                            )}

                        </GoogleMap>
                    )}
                </div>
            </div>

        </main>
    );
};

export default DealsPage;
