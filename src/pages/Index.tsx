/**
 * Campus Rental Finder - Main Index Page
 * 
 * 👻 Coded with ❤️ by Freddy (Ghost) Mbithi
 * 🚀 Making student housing search a breeze
 * 
 * @author Fredrick "Freddy" Mbithi
 * @github https://github.com/FredrickMbithi
 */

import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/PropertyCard";
import { SearchFilters } from "@/components/SearchFilters";
import { PropertyDetailModal } from "@/components/PropertyDetailModal";
import { Home, LogIn, User } from "lucide-react";
import { normalizeRoomType } from "@/constants/roomTypes";
import { useAuth } from "@/hooks/useAuth";
import api from "@/services/api";
import { useToast } from "@/hooks/use-toast";
import royalPalm1 from "@/assets/royal-palm-1.jpg";
import kanguHeightsExterior from "@/assets/kangu-heights-exterior.jpg";
import royalPalmKitchen from "@/assets/royal-palm-kitchen.jpg";
import kingQueensExterior from "@/assets/king-queens-exterior.jpg";
import neemaCourtsInterior from "@/assets/neema-courts-interior.jpg";
import kingQueensRoom from "@/assets/king-queens-room.jpg";
import neemaCourtsExterior from "@/assets/neema-courts-exterior.jpg";
import kanguHeightsFront from "@/assets/kangu-heights-front.jpg";

// Property listings
const initialMockProperties = [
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
    type: "Bedsitter",
    description:
      "Modern studio apartment at Royal Palm with excellent amenities. Perfect location within walking distance of campus with all utilities included.",
    landlord: {
      name: "James Kamau",
      email: "j.kamau@gmail.com",
      phone: "+254 722 345 678",
    },
    reviews: [
      {
        id: 1,
        reviewerName: "Jane Muthoni",
        rating: 5,
        comment: "Excellent location and very clean. The landlord is responsive and the amenities are well-maintained. Highly recommend for students!",
        date: "2025-10-15T10:30:00.000Z"
      },
      {
        id: 2,
        reviewerName: "Peter Ochieng",
        rating: 4,
        comment: "Good value for money. Close to campus and has all basic amenities. Only issue is parking can be tight during peak hours.",
        date: "2025-09-20T14:20:00.000Z"
      }
    ]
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
    type: "2 Bedroom",
    description:
      "Spacious 2-bedroom apartment at Kangu Heights. Modern building with excellent security and facilities. Perfect for sharing with a roommate.",
    landlord: {
      name: "Grace Wanjiru",
      email: "grace.wanjiru@gmail.com",
      phone: "+254 733 456 789",
    },
    reviews: [
      {
        id: 3,
        reviewerName: "David Njoroge",
        rating: 5,
        comment: "Amazing place! The gym and pool are fantastic. Very spacious for two people and the security is top-notch.",
        date: "2025-10-25T09:15:00.000Z"
      }
    ]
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
    type: "Single Room",
    description:
      "Beautiful 1-bedroom unit at Royal Palm with fully furnished kitchen. Clean, safe, and close to campus. Great for students who love to cook.",
    landlord: {
      name: "David Otieno",
      email: "d.otieno@gmail.com",
      phone: "+254 710 234 567",
    },
    reviews: []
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
    type: "Shared Room",
    description:
      "Luxury residence at King and Queens with all premium amenities. Spacious 3-bedroom house perfect for group living with modern facilities.",
    landlord: {
      name: "Mary Akinyi",
      email: "mary.akinyi@gmail.com",
      phone: "+254 745 678 901",
    },
    reviews: [
      {
        id: 4,
        reviewerName: "Sarah Wambui",
        rating: 4,
        comment: "Great for sharing with friends. All amenities work well and the location is convenient.",
        date: "2025-10-10T16:45:00.000Z"
      }
    ]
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
    type: "Bedsitter",
    description:
      "Contemporary studio apartment at Neema Courts with modern interior design. Quiet neighborhood with easy access to public transport.",
    landlord: {
      name: "Peter Mwangi",
      email: "p.mwangi@gmail.com",
      phone: "+254 720 789 012",
    },
    reviews: []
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
    type: "Single Room",
    description:
      "Comfortable single room at King and Queens. Perfect for students seeking quality accommodation with reliable amenities.",
    landlord: {
      name: "Jane Njeri",
      email: "jane.njeri@gmail.com",
      phone: "+254 734 890 123",
    },
    reviews: []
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
    type: "2 Bedroom",
    description:
      "Well-maintained 2-bedroom apartment in Neema Courts main building. Secure compound with ample parking and great community atmosphere.",
    landlord: {
      name: "Robert Omondi",
      email: "r.omondi@gmail.com",
      phone: "+254 711 901 234",
    },
    reviews: []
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
    type: "2 Bedroom",
    description:
      "Prime front-facing units at Kangu Heights. Modern 2-bedroom apartments with excellent natural lighting and secure parking.",
    landlord: {
      name: "Catherine Wambui",
      email: "c.wambui@gmail.com",
      phone: "+254 725 012 345",
    },
    reviews: []
  },
];

export default function Index() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { toast } = useToast();
  
  // 🔥 Ghost's real API integration - no more mock data!
  const [properties, setProperties] = useState(initialMockProperties); // Fallback to mock
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState([4500, 5500]);
  const [propertyType, setPropertyType] = useState("all");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [distance, setDistance] = useState(10);
  const [selectedProperty, setSelectedProperty] = useState<
    (typeof initialMockProperties)[0] | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 👻 Freddy's magic: Load properties from API on mount
  useEffect(() => {
    const loadProperties = async () => {
      try {
        setIsLoading(true);
        const data = await api.getProperties();
        
        // Transform API data to match frontend format
        const transformedProperties = data.map((prop: any) => ({
          id: prop.id,
          title: prop.name,
          price: parseFloat(prop.price),
          location: prop.location,
          bedrooms: prop.bedrooms,
          bathrooms: prop.bathrooms,
          area: prop.sqft,
          image: prop.image || royalPalm1, // Fallback image
          amenities: prop.amenities || [],
          type: prop.property_type,
          description: prop.description,
          landlord: {
            name: `${prop.landlord?.first_name || ''} ${prop.landlord?.last_name || ''}`.trim() || 'Property Owner',
            email: prop.landlord?.email || '',
            phone: prop.landlord?.phone || '',
          },
          reviews: prop.reviews || [],
          distance_from_campus_km: prop.distance_from_campus_km,
        }));

        setProperties(transformedProperties.length > 0 ? transformedProperties : initialMockProperties);
        
        toast({
          title: "✅ Properties Loaded",
          description: `Found ${transformedProperties.length} properties from database`,
        });
      } catch (error) {
        console.error('Failed to fetch properties:', error);
        toast({
          variant: "destructive",
          title: "⚠️ Using Demo Data",
          description: "Couldn't connect to server. Showing sample properties.",
        });
        // Keep mock data as fallback
      } finally {
        setIsLoading(false);
      }
    };

    loadProperties();
  }, [toast]);

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice =
      property.price >= priceRange[0] && property.price <= priceRange[1];
    
    // Normalize both the property type and the filter type for comparison
    const normalizedPropertyType = normalizeRoomType(property.type);
    const matchesType =
      propertyType === "all" || normalizedPropertyType === propertyType;
    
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

  // Calculate type counts for the filter dropdown
  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: properties.length };
    
    properties.forEach((property) => {
      const normalizedType = normalizeRoomType(property.type);
      counts[normalizedType] = (counts[normalizedType] || 0) + 1;
    });
    
    return counts;
  }, [properties]);

  const handleViewDetails = (property: (typeof initialMockProperties)[0]) => {
    setSelectedProperty(property);
    setIsModalOpen(true);
  };

  const handleUpdateReviews = (propertyId: number, updatedReviews: any[]) => {
    setProperties(prevProperties =>
      prevProperties.map(prop =>
        prop.id === propertyId
          ? { ...prop, reviews: updatedReviews }
          : prop
      )
    );
    
    // Also update selected property if it's the same
    if (selectedProperty && selectedProperty.id === propertyId) {
      setSelectedProperty({ ...selectedProperty, reviews: updatedReviews });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Compact Header */}
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
              <Home className="h-5 w-5 text-primary" />
              <h1 className="text-base font-semibold">Campus Rental Finder</h1>
            </div>

            {/* Auth Buttons - 👻 Freddy's dynamic auth */}
            <div className="flex items-center gap-2">
              {isAuthenticated && user ? (
                <>
                  <span className="text-sm text-muted-foreground">
                    Welcome, <strong>{user.first_name || user.username}</strong>! 👋
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-sm"
                    onClick={() => {
                      logout();
                      toast({
                        title: "👋 Logged Out",
                        description: "See you soon!",
                      });
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-sm"
                    onClick={() => navigate("/register")}
                  >
                    <User className="h-4 w-4 mr-1" />
                    Register
                  </Button>
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-white text-sm"
                    onClick={() => navigate("/login")}
                  >
                    <LogIn className="h-4 w-4 mr-1" />
                    Login
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-primary text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Find Your Perfect Student Home
          </h2>
          <p className="text-base md:text-lg opacity-90 max-w-2xl mx-auto">
            Discover affordable and convenient housing options near your campus
          </p>
        </div>
      </section>

      {/* Search and Filters Section */}
      <div className="bg-background border-b">
        <div className="container mx-auto px-4 py-4">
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
            typeCounts={typeCounts}
          />
        </div>
      </div>

      {/* Main Content - 🔥 Ghost's property showcase */}
      <main className="container mx-auto px-4 py-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {isLoading ? "Loading..." : `${filteredProperties.length} properties found`}
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 bg-muted animate-pulse rounded-lg"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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
        )}

        {!isLoading && filteredProperties.length === 0 && (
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
        onUpdateReviews={handleUpdateReviews}
      />

      {/* Footer */}
      <footer className="border-t mt-16 py-8 bg-muted/30">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="text-sm">© 2025 Campus Rental Finder. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
