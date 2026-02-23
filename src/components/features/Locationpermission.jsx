'use client';

import { useState, useEffect, useCallback } from 'react';
import { MapPin, X } from 'lucide-react';

// ─── Hook ─────────────────────────────────────────────────────────────────────

export const useLocationPermission = () => {
    const [location, setLocation] = useState(null);  // { lat, lng }
    const [status, setStatus] = useState('idle');    // idle | requesting | granted | denied | unavailable

    const fetchLocation = useCallback(() => {
        if (!navigator?.geolocation) { setStatus('unavailable'); return; }
        setStatus('requesting');
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
                setStatus('granted');
            },
            () => setStatus('denied')
        );
    }, []);

    // Ask on load — browser native prompt fires automatically
    useEffect(() => {
        if (!navigator?.permissions) {
            fetchLocation();
            return;
        }
        navigator.permissions.query({ name: 'geolocation' }).then((result) => {
            if (result.state === 'denied') {
                setStatus('denied');
                return;
            }
            // 'granted' or 'prompt' — request immediately
            fetchLocation();

            result.onchange = () => {
                if (result.state === 'granted') fetchLocation();
                if (result.state === 'denied')  setStatus('denied');
            };
        });
    }, [fetchLocation]);

    return { location, status };
};

// ─── Denied Banner ────────────────────────────────────────────────────────────

export const LocationDeniedBanner = ({ onDismiss }) => (
    <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800">
        <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
        <p className="flex-1">
            Location access was denied. Enable it in your browser settings to see nearby deals.
        </p>
        {onDismiss && (
            <button onClick={onDismiss} className="text-amber-500 hover:text-amber-700">
                <X className="w-4 h-4" />
            </button>
        )}
    </div>
);

export const LocationPermission = () => {
    const [bannerDismissed, setBannerDismissed] = useState(false);
    const { location, status } = useLocationPermission(); // fires on mount

    return (
        <>
            {status === 'denied' && !bannerDismissed && (
                <LocationDeniedBanner onDismiss={() => setBannerDismissed(true)} />
            )}
            {/* use location.lat / location.lng once status === 'granted' */}
        </>
    );
}