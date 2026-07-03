import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from "react-leaflet";
import L from "leaflet";
import { useTracking } from "@/hooks/useTracking";
import { Unit } from "@/types/tracking.types";


function createMarkerIcon(color: string, isLost = false): L.DivIcon {
    const pulseClass = isLost ? "marker-pulse-lost" : "";
    return L.divIcon({
        className: `custom-marker ${pulseClass}`,
        html: `
            <div class="marker-pin" style="--marker-color: ${color}">
                <svg width="28" height="36" viewBox="0 0 28 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 0C6.268 0 0 6.268 0 14c0 10.5 14 22 14 22s14-11.5 14-22C28 6.268 21.732 0 14 0z" fill="${color}"/>
                    <circle cx="14" cy="14" r="6" fill="white" fill-opacity="0.3"/>
                    <circle cx="14" cy="14" r="3" fill="white"/>
                </svg>
            </div>
        `,
        iconSize: [28, 36],
        iconAnchor: [14, 36],
        popupAnchor: [0, -36],
    });
}

function getMarkerColor(unit: Unit): string {
    switch (unit.connectionStatus) {
        case "CONNECTED":
            return "#22c55e";
        case "STALE":
            return "#f59e0b";
        case "LOST":
            return "#ef4444";
        default:
            return "#3b82f6";
    }
}


const ORLEANS_CENTER: [number, number] = [47.9025, 1.9090];

interface MapViewProps {
    units: Unit[];
}


function MapResizer() {
    const map = useMap();
    useEffect(() => {
        const timer = setTimeout(() => map.invalidateSize(), 200);
        return () => clearTimeout(timer);
    }, [map]);
    return null;
}

export function MapView() {
    const { units } = useTracking();
    return (
        <div className="flex-1 relative min-h-0">
            <div className="absolute inset-0">
                <MapContainer
                    center={ORLEANS_CENTER}
                    zoom={13}
                    style={{ width: '100%', height: '100%' }}
                    zoomControl={false}
                    attributionControl={false}
                >
                    <TileLayer
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
                    />
                    <MapResizer />

                    {units.map((unit) => {
                        if (!unit.coordinates) return null;
                        const color = getMarkerColor(unit);
                        const isLost = unit.connectionStatus === "LOST";
                        const icon = createMarkerIcon(color, isLost);

                        return (
                            <Marker
                                key={unit.id}
                                position={[unit.coordinates.lat, unit.coordinates.lng]}
                                icon={icon}
                            >
                                <Tooltip
                                    permanent
                                    direction="top"
                                    offset={[0, -36]}
                                    className="callsign-tooltip"
                                >
                                    {unit.callsign}
                                </Tooltip>
                                <Popup className="custom-popup">
                                    <div className="text-sm font-bold">{unit.callsign}</div>
                                    <div className="text-xs text-gray-400">{unit.operationalStatus}</div>
                                </Popup>
                            </Marker>
                        );
                    })}
                </MapContainer>
            </div>
        </div>
    );
}
