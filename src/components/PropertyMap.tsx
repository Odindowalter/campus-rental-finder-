import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

interface Property {
  id: number;
  title: string;
  location: string;
  coordinates: [number, number];
}

interface PropertyMapProps {
  properties: Property[];
  onPropertySelect?: (id: number) => void;
}

export const PropertyMap = ({ properties, onPropertySelect }: PropertyMapProps) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);

  return (
    <div className="relative w-full h-full min-h-[400px] bg-muted/20 rounded-lg overflow-hidden">
      {/* Map placeholder with property markers */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-full relative" style={{
          backgroundImage: 'url("https://api.mapbox.com/styles/v1/mapbox/light-v11/static/-1.286,36.817,12,0/800x600@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw")',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          <div className="absolute inset-0 bg-primary/5" />
          
          {/* Property markers */}
          {properties.slice(0, 5).map((property, index) => (
            <div
              key={property.id}
              className="absolute cursor-pointer transition-transform hover:scale-125"
              style={{
                left: `${20 + index * 15}%`,
                top: `${30 + index * 10}%`,
              }}
              onClick={() => {
                setSelectedProperty(property.id);
                onPropertySelect?.(property.id);
              }}
            >
              <div className={`relative ${selectedProperty === property.id ? 'animate-bounce' : ''}`}>
                <MapPin
                  className={`h-8 w-8 drop-shadow-lg ${
                    selectedProperty === property.id
                      ? "text-primary fill-primary"
                      : "text-destructive fill-destructive"
                  }`}
                />
                {selectedProperty === property.id && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white p-2 rounded shadow-lg whitespace-nowrap text-xs z-10 animate-fade-in">
                    <p className="font-semibold">{property.title}</p>
                    <p className="text-muted-foreground">{property.location}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {/* Map overlay text */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur p-2 rounded text-xs text-muted-foreground">
            📍 Nairobi, Kenya Area
          </div>
        </div>
      </div>
    </div>
  );
};
