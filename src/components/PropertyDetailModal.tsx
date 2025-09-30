import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Ruler, Mail, Phone } from "lucide-react";

interface PropertyDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: {
    title: string;
    price: number;
    location: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    image: string;
    amenities: string[];
    type: string;
    description: string;
    landlord: {
      name: string;
      email: string;
      phone: string;
    };
  } | null;
}

export const PropertyDetailModal = ({
  isOpen,
  onClose,
  property,
}: PropertyDetailModalProps) => {
  if (!property) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{property.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative h-64 rounded-lg overflow-hidden">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <Badge className="absolute top-3 left-3 gradient-primary border-0 text-primary-foreground">
              {property.type}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-3xl font-bold text-primary">
                ${property.price}
              </span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{property.location}</span>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Bed className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">{property.bedrooms} Bedrooms</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">
                {property.bathrooms} Bathrooms
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Ruler className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">{property.area} sqft</span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              {property.description}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((amenity, index) => (
                <Badge key={index} variant="secondary">
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-3">Contact Landlord</h3>
            <div className="bg-muted/50 p-4 rounded-lg space-y-3">
              <p className="font-medium">{property.landlord.name}</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`mailto:${property.landlord.email}`}
                    className="text-primary hover:underline"
                  >
                    {property.landlord.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`tel:${property.landlord.phone}`}
                    className="text-primary hover:underline"
                  >
                    {property.landlord.phone}
                  </a>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button className="flex-1 gradient-primary border-0">
                  Send Message
                </Button>
                <Button variant="outline" className="flex-1">
                  Schedule Tour
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
