import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Checkbox } from "@/components/ui/checkbox";

interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  priceRange: number[];
  setPriceRange: (value: number[]) => void;
  propertyType: string;
  setPropertyType: (value: string) => void;
  selectedAmenities: string[];
  setSelectedAmenities: (value: string[]) => void;
  distance: number;
  setDistance: (value: number) => void;
}

const amenitiesList = [
  "WiFi",
  "Parking",
  "Laundry",
  "Gym",
  "Pool",
  "Security",
  "Furnished",
  "Air Conditioning",
];

export const SearchFilters = ({
  searchQuery,
  setSearchQuery,
  priceRange,
  setPriceRange,
  propertyType,
  setPropertyType,
  selectedAmenities,
  setSelectedAmenities,
  distance,
  setDistance,
}: SearchFiltersProps) => {
  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(
      selectedAmenities.includes(amenity)
        ? selectedAmenities.filter((a) => a !== amenity)
        : [...selectedAmenities, amenity]
    );
  };

  return (
    <div className="bg-card p-4 rounded-lg shadow-card space-y-4">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by location, property name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <SlidersHorizontal className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Advanced Filters</SheetTitle>
            </SheetHeader>
            <div className="space-y-6 mt-6">
              <div className="space-y-2">
                <Label>Property Type</Label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="apartment">Apartment</SelectItem>
                    <SelectItem value="studio">Studio</SelectItem>
                    <SelectItem value="house">House</SelectItem>
                    <SelectItem value="shared">Shared Room</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-4">
                <Label>
                  Price Range: KES {priceRange[0]} - KES {priceRange[1]}
                </Label>
                <Slider
                  min={4500}
                  max={5500}
                  step={100}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="w-full"
                />
              </div>

              <div className="space-y-4">
                <Label>
                  Distance from Campus: {distance} km
                </Label>
                <Slider
                  min={0}
                  max={10}
                  step={0.5}
                  value={[distance]}
                  onValueChange={(value) => setDistance(value[0])}
                  className="w-full"
                />
              </div>

              <div className="space-y-3">
                <Label>Amenities</Label>
                <div className="space-y-2">
                  {amenitiesList.map((amenity) => (
                    <div key={amenity} className="flex items-center space-x-2">
                      <Checkbox
                        id={amenity}
                        checked={selectedAmenities.includes(amenity)}
                        onCheckedChange={() => toggleAmenity(amenity)}
                      />
                      <label
                        htmlFor={amenity}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                      >
                        {amenity}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex gap-2 flex-wrap">
        <Select value={propertyType} onValueChange={setPropertyType}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="apartment">Apartment</SelectItem>
            <SelectItem value="studio">Studio</SelectItem>
            <SelectItem value="house">House</SelectItem>
            <SelectItem value="shared">Shared Room</SelectItem>
          </SelectContent>
        </Select>

        <div className="flex-1 text-sm text-muted-foreground flex items-center gap-4">
          <span>Price: KES {priceRange[0]} - KES {priceRange[1]}</span>
          <span>•</span>
          <span>Distance: ≤ {distance} km</span>
        </div>
      </div>
    </div>
  );
};
