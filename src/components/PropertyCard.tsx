/**
 * Campus Rental Finder - Property Card Component
 * 
 * 👻 Designed by Freddy (Ghost) Mbithi
 * 🏡 Beautiful property cards for the perfect student home
 * 
 * @author Fredrick "Freddy" Mbithi
 */

import { Heart, MapPin, Bed, Bath, Ruler } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { normalizeRoomType, getRoomTypeMeta } from "@/constants/roomTypes";

interface PropertyCardProps {
  id: number;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  amenities: string[];
  type: string;
  onViewDetails: () => void;
}

export const PropertyCard = ({
  title,
  price,
  location,
  bedrooms,
  bathrooms,
  area,
  image,
  amenities,
  type,
  onViewDetails,
}: PropertyCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const roomType = normalizeRoomType(type);
  const roomMeta = getRoomTypeMeta(roomType);

  return (
    <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg group cursor-pointer border-border">
      <div className="relative overflow-hidden h-52">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2.5 right-2.5 rounded-full h-8 w-8 bg-background/90 hover:bg-background"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={`h-3.5 w-3.5 ${
              isFavorite ? "fill-destructive text-destructive" : ""
            }`}
          />
        </Button>
        <Badge 
          className={`absolute top-2.5 left-2.5 ${roomMeta.bgColor} ${roomMeta.color} border-0 font-medium text-xs px-2 py-1`}
          aria-label={`Property type: ${roomMeta.label}`}
        >
          <span className="mr-1" aria-hidden="true">{roomMeta.icon}</span>
          {roomMeta.label}
        </Badge>
      </div>
      <CardContent className="p-4" onClick={onViewDetails}>
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1">{title}</h3>
            <div className="flex items-center text-muted-foreground text-sm mt-1">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="line-clamp-1">{location}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Ruler className="h-4 w-4" />
              <span>{area} sqft</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {amenities.slice(0, 4).map((amenity, index) => (
              <Badge key={index} variant="secondary" className="text-xs font-normal px-2 py-0.5">
                {amenity}
              </Badge>
            ))}
            {amenities.length > 4 && (
              <Badge variant="secondary" className="text-xs font-normal px-2 py-0.5">
                +{amenities.length - 4}
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div>
              <span className="text-xl font-bold text-primary">KES {price.toLocaleString()}</span>
              <span className="text-muted-foreground text-xs">/month</span>
            </div>
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white h-8 text-xs px-4">
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
