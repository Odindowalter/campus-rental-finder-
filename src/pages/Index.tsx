import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { SearchFilters } from "@/components/SearchFilters";
import { PropertyDetailModal } from "@/components/PropertyDetailModal";
import { Home, LogIn, User } from "lucide-react";

// Mock data
const mockProperties = [
  {
    id: 1,
    title: "Modern Studio Near Campus",
    price: 850,
    location: "0.5 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 450,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80",
    amenities: ["WiFi", "Parking", "Laundry", "Security"],
    type: "Studio",
    description:
      "Cozy studio apartment perfect for students. Located within walking distance of campus with all utilities included. Features modern furnishings and high-speed internet.",
    landlord: {
      name: "John Smith",
      email: "john.smith@example.com",
      phone: "+1 (555) 123-4567",
    },
  },
  {
    id: 2,
    title: "Spacious 2BR Apartment",
    price: 1400,
    location: "1.2 mi from Main Campus",
    bedrooms: 2,
    bathrooms: 2,
    area: 850,
    image: "https://images.unsplash.com/photo-1502672260066-6bc35f0af07e?w=800&auto=format&fit=crop&q=80",
    amenities: ["WiFi", "Gym", "Pool", "Parking", "Furnished"],
    type: "Apartment",
    description:
      "Beautiful 2-bedroom apartment with modern amenities. Perfect for sharing with a roommate. Includes access to gym and pool facilities.",
    landlord: {
      name: "Sarah Johnson",
      email: "sarah.j@example.com",
      phone: "+1 (555) 234-5678",
    },
  },
  {
    id: 3,
    title: "Affordable Shared Room",
    price: 450,
    location: "0.3 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 300,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&auto=format&fit=crop&q=80",
    amenities: ["WiFi", "Laundry", "Kitchen Access"],
    type: "Shared",
    description:
      "Budget-friendly shared accommodation ideal for students. Clean, safe, and close to campus. Great community atmosphere.",
    landlord: {
      name: "Michael Chen",
      email: "m.chen@example.com",
      phone: "+1 (555) 345-6789",
    },
  },
  {
    id: 4,
    title: "Luxury Student Housing",
    price: 1850,
    location: "0.8 mi from Main Campus",
    bedrooms: 3,
    bathrooms: 2,
    area: 1200,
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop&q=80",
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
      "Premium student housing with all amenities included. Perfect for group living with spacious rooms and modern facilities.",
    landlord: {
      name: "Emily Rodriguez",
      email: "e.rodriguez@example.com",
      phone: "+1 (555) 456-7890",
    },
  },
  {
    id: 5,
    title: "Cozy 1BR with Balcony",
    price: 950,
    location: "1.5 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 550,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80",
    amenities: ["WiFi", "Parking", "Furnished", "Air Conditioning"],
    type: "Apartment",
    description:
      "Charming one-bedroom apartment with a private balcony. Quiet neighborhood with easy access to public transport.",
    landlord: {
      name: "David Park",
      email: "d.park@example.com",
      phone: "+1 (555) 567-8901",
    },
  },
  {
    id: 6,
    title: "Budget Studio Apartment",
    price: 650,
    location: "2.0 mi from Main Campus",
    bedrooms: 1,
    bathrooms: 1,
    area: 400,
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&auto=format&fit=crop&q=80",
    amenities: ["WiFi", "Laundry", "Kitchen"],
    type: "Studio",
    description:
      "Affordable studio perfect for students on a budget. Basic amenities with reliable internet and laundry facilities.",
    landlord: {
      name: "Lisa Wang",
      email: "l.wang@example.com",
      phone: "+1 (555) 678-9012",
    },
  },
];

export default function Index() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [propertyType, setPropertyType] = useState("all");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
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

    return matchesSearch && matchesPrice && matchesType && matchesAmenities;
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
                setPriceRange([0, 5000]);
                setPropertyType("all");
                setSelectedAmenities([]);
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
