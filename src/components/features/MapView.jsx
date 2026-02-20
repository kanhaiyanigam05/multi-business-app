"use client";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";

const containerStyle = {
    width: "100%",
    height: "100%",
};

export default function MapView({ services }) {
    /*const { isLoaded } = useLoadScript({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
    });*/

    if (!isLoaded) return <div>Loading...</div>;

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={{ lat: 37.7749, lng: -122.4194 }}
            zoom={12}
        >
            {services.map((service) => (
                <Marker
                    key={service.id}
                    position={{
                        lat: service.latitude,
                        lng: service.longitude,
                    }}
                />
            ))}
        </GoogleMap>
    );
}
