import React, { useEffect, useRef } from 'react';
import { Incident } from '../types';

declare global {
  interface Window {
    L: any;
  }
}

interface MapProps {
  center: [number, number];
  zoom: number;
  incidents?: Incident[];
  route?: [number, number][];
  className?: string;
}

export const Map: React.FC<MapProps> = ({ center, zoom, incidents = [], route, className = "" }) => {
  const mapRef = useRef<any>(null);
  const containerId = useRef(`map-${Math.random().toString(36).substr(2, 9)}`);

  useEffect(() => {
    if (!window.L) return;

    // Initialize Map if not already initialized
    if (!mapRef.current) {
      mapRef.current = window.L.map(containerId.current, {
        zoomControl: false,
        attributionControl: false
      }).setView(center, zoom);

      // Add CartoDB Dark Matter Tiles (Sleek, Dark Theme)
      window.L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 19,
        subdomains: 'abcd',
      }).addTo(mapRef.current);
    } else {
        // Update view if props change
        mapRef.current.setView(center, zoom);
    }

    // Cleanup existing layers
    mapRef.current.eachLayer((layer: any) => {
        if (!layer._url) { // Don't remove tile layer
            mapRef.current.removeLayer(layer);
        }
    });

    // Add Incident Markers
    incidents.forEach(incident => {
        let colorClass = "";
        let pulseClass = "";
        
        switch (incident.severity) {
            case 'critical':
                colorClass = "bg-brick-red";
                pulseClass = "animate-ping";
                break;
            case 'major':
                colorClass = "bg-amber-clay";
                break;
            case 'minor':
                colorClass = "bg-forest-teal";
                break;
            case 'fixed':
                colorClass = "bg-banyan-green";
                break;
            default:
                colorClass = "bg-gray-500";
        }

        const iconHtml = `
            <div class="relative w-4 h-4 group cursor-pointer">
                ${incident.severity === 'critical' ? `<div class="absolute inset-0 rounded-full ${colorClass} opacity-75 ${pulseClass}"></div>` : ''}
                <div class="relative w-4 h-4 rounded-full border-2 border-white ${colorClass} shadow-lg"></div>
                <div class="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-white text-gray-900 p-2 rounded shadow-xl z-50 text-[10px]">
                    <p class="font-bold uppercase mb-0.5">${incident.severity}</p>
                    <p class="leading-tight">${incident.title}</p>
                </div>
            </div>
        `;

        const icon = window.L.divIcon({
            className: 'bg-transparent',
            html: iconHtml,
            iconSize: [16, 16],
            iconAnchor: [8, 8]
        });

        window.L.marker([incident.lat, incident.lng], { icon }).addTo(mapRef.current);
    });

    // Add Route Polyline
    if (route && route.length > 0) {
        window.L.polyline(route, {
            color: '#2563EB', // Primary Blue
            weight: 4,
            opacity: 0.8,
            dashArray: '10, 10',
            lineCap: 'round'
        }).addTo(mapRef.current);

        // Add start and end markers for route
        const start = route[0];
        const end = route[route.length - 1];

        // Start Icon
        const startIcon = window.L.divIcon({
            className: 'bg-transparent',
            html: `<div class="w-3 h-3 bg-white rounded-full border-2 border-gray-900 shadow-md"></div>`,
            iconSize: [12, 12]
        });
        window.L.marker(start, { icon: startIcon }).addTo(mapRef.current);

        // End Icon
        const endIcon = window.L.divIcon({
            className: 'bg-transparent',
            html: `<div class="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white"><span class="material-symbols-outlined text-[14px] font-bold">location_on</span></div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 24]
        });
        window.L.marker(end, { icon: endIcon }).addTo(mapRef.current);
    }

  }, [center, zoom, incidents, route]);

  return <div id={containerId.current} className={`w-full h-full z-0 ${className}`}></div>;
};