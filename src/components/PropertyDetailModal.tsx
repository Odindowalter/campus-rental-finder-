import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Bed, Bath, Ruler, Mail, Phone } from "lucide-react";
import { PropertyMap } from "./PropertyMap";
import { ReviewsList } from "./ReviewsList";
import { normalizeRoomType, getRoomTypeMeta } from "@/constants/roomTypes";

interface Review {
  id: number;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

interface PropertyDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  property: {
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
    description: string;
    landlord: {
      name: string;
      email: string;
      phone: string;
    };
    reviews?: Review[];
  } | null;
  onUpdateReviews?: (propertyId: number, reviews: Review[]) => void;
}

export const PropertyDetailModal = ({
  isOpen,
  onClose,
  property,
  onUpdateReviews,
}: PropertyDetailModalProps) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  // Update reviews when property changes
  useEffect(() => {
    if (property?.reviews) {
      setReviews(property.reviews);
    } else {
      setReviews([]);
    }
  }, [property?.id, property?.reviews]);

  if (!property) return null;

  const roomType = normalizeRoomType(property.type);
  const roomMeta = getRoomTypeMeta(roomType);

  const handleAddReview = (newReview: { rating: number; comment: string; reviewerName: string }) => {
    const review: Review = {
      id: Date.now(),
      reviewerName: newReview.reviewerName,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString(),
    };

    const updatedReviews = [review, ...reviews];
    setReviews(updatedReviews);
    
    // Notify parent component to update the property data
    if (onUpdateReviews) {
      onUpdateReviews(property.id, updatedReviews);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{property.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="relative h-72 rounded-lg overflow-hidden">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            <Badge 
              className={`absolute top-3 left-3 ${roomMeta.bgColor} ${roomMeta.color} border-0 font-medium`}
            >
              <span className="mr-1" aria-hidden="true">{roomMeta.icon}</span>
              {roomMeta.label}
            </Badge>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <span className="text-3xl font-bold text-primary">
                KES {property.price.toLocaleString()}
              </span>
              <span className="text-muted-foreground text-sm">/month</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{property.location}</span>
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
                <Badge key={index} variant="secondary" className="font-normal">
                  {amenity}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Location</h3>
            <div className="rounded-lg overflow-hidden border border-border">
              <PropertyMap 
                properties={[
                  {
                    id: 1,
                    title: property.title,
                    location: property.location,
                    coordinates: [-1.286 + Math.random() * 0.05, 36.817 + Math.random() * 0.05] as [number, number]
                  }
                ]}
              />
            </div>
          </div>

          {/* Reviews Section - 👻 Freddy's review system */}
          <div className="border-t pt-6">
            <ReviewsList 
              propertyId={property.id} 
              reviews={reviews} 
              onAddReview={handleAddReview} 
            />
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
                <Button className="flex-1 bg-primary hover:bg-primary/90 text-white">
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
