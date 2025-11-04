import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { SearchFilters } from "@/components/SearchFilters";
import { PropertyDetailModal } from "@/components/PropertyDetailModal";
import { Home, LogIn, User } from "lucide-react";
import royalPalm1 from "@/assets/royal-palm-1.jpg";
import kanguHeightsExterior from "@/assets/kangu-heights-exterior.jpg";
import royalPalmKitchen from "@/assets/royal-palm-kitchen.jpg";
import kingQueensExterior from "@/assets/king-queens-exterior.jpg";
import neemaCourtsInterior from "@/assets/neema-courts-interior.jpg";
import kingQueensRoom from "@/assets/king-queens-room.jpg";
import neemaCourtsExterior from "@/assets/neema-courts-exterior.jpg";
import kanguHeightsFront from "@/assets/kangu-heights-front.jpg";

// Property listings
const mockProperties = [
  {
    id: 1,
    title: "Royal Palm - Studio Unit",
    price: 4800,
    location: "0.5 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 450,
    image: royalPalm1,
    amenities: ["WiFi", "Parking", "Laundry", "Security"],
    type: "Studio",
    description:
      "Modern studio apartment at Royal Palm with excellent amenities. Perfect location within walking distance of campus with all utilities included.",
    landlord: {
      name: "John Smith",
      email: "john.smith@example.com",
      phone: "+1 (555) 123-4567",
    },
  },
  {
    id: 2,
    title: "Kangu Heights - 2BR Apartment",
    price: 5400,
    location: "1.2 mi from Main Campus",
    bedrooms: 2,
    bathrooms: 2,
    area: 850,
    image: kanguHeightsExterior,
    amenities: ["WiFi", "Gym", "Pool", "Parking", "Furnished"],
    type: "Apartment",
    description:
      "Spacious 2-bedroom apartment at Kangu Heights. Modern building with excellent security and facilities. Perfect for sharing with a roommate.",
    landlord: {
      name: "Sarah Johnson",
      email: "sarah.j@example.com",
      phone: "+1 (555) 234-5678",
    },
  },
  {
    id: 3,
    title: "Royal Palm - Furnished Kitchen Unit",
    price: 5000,
    location: "0.3 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 500,
    image: royalPalmKitchen,
    amenities: ["WiFi", "Laundry", "Kitchen", "Furnished"],
    type: "Apartment",
    description:
      "Beautiful 1-bedroom unit at Royal Palm with fully furnished kitchen. Clean, safe, and close to campus. Great for students who love to cook.",
    landlord: {
      name: "Michael Chen",
      email: "m.chen@example.com",
      phone: "+1 (555) 345-6789",
    },
  },
  {
    id: 4,
    title: "King and Queens - Premium Residence",
    price: 5500,
    location: "0.8 mi from Main Campus",
    bedrooms: 3,
    bathrooms: 2,
    area: 1200,
    image: kingQueensExterior,
    amenities: [
      "WiFi",
      "Parking",
      "Gym",
      "Pool",
      "Security",
      "Furnished",
      "Air Conditioning",
    ],
    type: "House",
    description:
      "Luxury residence at King and Queens with all premium amenities. Spacious 3-bedroom house perfect for group living with modern facilities.",
    landlord: {
      name: "Emily Rodriguez",
      email: "e.rodriguez@example.com",
      phone: "+1 (555) 456-7890",
    },
  },
  {
    id: 5,
    title: "Neema Courts - Modern Studio",
    price: 5000,
    location: "1.5 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 550,
    image: neemaCourtsInterior,
    amenities: ["WiFi", "Parking", "Furnished", "Air Conditioning"],
    type: "Studio",
    description:
      "Contemporary studio apartment at Neema Courts with modern interior design. Quiet neighborhood with easy access to public transport.",
    landlord: {
      name: "David Park",
      email: "d.park@example.com",
      phone: "+1 (555) 567-8901",
    },
  },
  {
    id: 6,
    title: "King and Queens - Spacious Room",
    price: 4700,
    location: "0.8 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 400,
    image: kingQueensRoom,
    amenities: ["WiFi", "Laundry", "Kitchen", "Security"],
    type: "Apartment",
    description:
      "Comfortable single room at King and Queens. Perfect for students seeking quality accommodation with reliable amenities.",
    landlord: {
      name: "Lisa Wang",
      email: "l.wang@example.com",
      phone: "+1 (555) 678-9012",
    },
  },
  {
    id: 7,
    title: "Neema Courts - Main Building",
    price: 5200,
    location: "1.5 mi from Main Campus",
    bedrooms: 2,
    bathrooms: 1,
    area: 700,
    image: neemaCourtsExterior,
    amenities: ["WiFi", "Parking", "Security", "Laundry"],
    type: "Apartment",
    description:
      "Well-maintained 2-bedroom apartment in Neema Courts main building. Secure compound with ample parking and great community atmosphere.",
    landlord: {
      name: "Robert Brown",
      email: "r.brown@example.com",
      phone: "+1 (555) 789-0123",
    },
  },
  {
    id: 8,
    title: "Kangu Heights - Front Units",
    price: 5300,
    location: "1.0 mi from Main Campus",
    bedrooms: 2,
    bathrooms: 1,
    area: 800,
    image: kanguHeightsFront,
    amenities: ["WiFi", "Parking", "Security", "Water", "Furnished"],
    type: "Apartment",
    description:
      "Prime front-facing units at Kangu Heights. Modern 2-bedroom apartments with excellent natural lighting and secure parking.",
    landlord: {
      name: "Patricia Green",
      email: "p.green@example.com",
      phone: "+1 (555) 890-1234",
    },
  },
];

export default function Index() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([4500, 5500]);
  const [propertyType, setPropertyType] = useState("all");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [distance, setDistance] = useState(10);
  const [selectedProperty, setSelectedProperty] = useState<
    (typeof mockProperties)[0] | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProperties = mockProperties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice =
      property.price >= priceRange[0] && property.price <= priceRange[1];
    const matchesType =
      propertyType === "all" ||
      property.type.toLowerCase() === propertyType.toLowerCase();
    const matchesAmenities =
      selectedAmenities.length === 0 ||
      selectedAmenities.every((amenity) =>
        property.amenities.includes(amenity)
      );
    
    // Extract distance from location string (e.g., "0.5 mi" -> 0.8 km)
    const distanceMatch = property.location.match(/(\d+\.?\d*)\s*mi/);
    const propertyDistance = distanceMatch ? parseFloat(distanceMatch[1]) * 1.6 : 0;
    const matchesDistance = propertyDistance <= distance;

    return matchesSearch && matchesPrice && matchesType && matchesAmenities && matchesDistance;
  });

  const handleViewDetails = (property: (typeof mockProperties)[0]) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Campus Rental Finder</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4 mr-2" />
              Register
            </Button>
            <Button
              size="sm"
              className="gradient-primary border-0"
              onClick={() => navigate("/login")}
            >
              <LogIn className="h-4 w-4 mr-2" />
              Login
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="gradient-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
            Find Your Perfect Student Home
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto animate-fade-in">
            Discover affordable and convenient housing options near your campus
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 animate-slide-up">
          <SearchFilters
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            propertyType={propertyType}
            setPropertyType={setPropertyType}
            selectedAmenities={selectedAmenities}
            setSelectedAmenities={setSelectedAmenities}
            distance={distance}
            setDistance={setDistance}
          />
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-muted-foreground">
            {filteredProperties.length} properties found
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property, index) => (
            <div
              key={property.id}
              className="animate-fade-in"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <PropertyCard
                {...property}
                onViewDetails={() => handleViewDetails(property)}
              />
            </div>
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No properties found matching your criteria
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setPriceRange([4500, 5500]);
                setPropertyType("all");
                setSelectedAmenities([]);
                setDistance(10);
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </main>

      {/* Property Detail Modal */}
      <PropertyDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        property={selectedProperty}
      />

      {/* Footer */}
      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 Campus Rental Finder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
