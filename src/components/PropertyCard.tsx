import { Heart, MapPin, Bed, Bath, Ruler } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";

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

  return (
    <Card className="overflow-hidden transition-smooth hover:shadow-lg-custom group cursor-pointer">
      <div className="relative overflow-hidden h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-smooth group-hover:scale-110"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-3 right-3 rounded-full"
          onClick={(e) => {
            e.stopPropagation();
            setIsFavorite(!isFavorite);
          }}
        >
          <Heart
            className={`h-4 w-4 ${
              isFavorite ? "fill-destructive text-destructive" : ""
            }`}
          />
        </Button>
        <Badge className="absolute top-3 left-3 gradient-primary border-0 text-primary-foreground">
          {type}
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

          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4 text-muted-foreground" />
              <span>{bedrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4 text-muted-foreground" />
              <span>{bathrooms}</span>
            </div>
            <div className="flex items-center gap-1">
              <Ruler className="h-4 w-4 text-muted-foreground" />
              <span>{area} sqft</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {amenities.slice(0, 3).map((amenity, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {amenity}
              </Badge>
            ))}
            {amenities.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{amenities.length - 3}
              </Badge>
            )}
          </div>

          <div className="flex items-center justify-between pt-2 border-t">
            <div>
              <span className="text-2xl font-bold text-primary">KES {price}</span>
              <span className="text-muted-foreground text-sm">/month</span>
            </div>
            <Button size="sm" className="gradient-primary border-0">
              View Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
