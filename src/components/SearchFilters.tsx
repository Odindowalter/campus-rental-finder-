import { Search, SlidersHorizontal, X } from "lucide-react";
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
import { Badge } from "@/components/ui/badge";
import { getAllRoomTypes, getRoomTypeMeta, RoomType } from "@/constants/roomTypes";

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
  typeCounts?: Record<string, number>;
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
  typeCounts = {},
}: SearchFiltersProps) => {
  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(
      selectedAmenities.includes(amenity)
        ? selectedAmenities.filter((a) => a !== amenity)
        : [...selectedAmenities, amenity]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setPropertyType("all");
    setPriceRange([4500, 5500]);
    setDistance(10);
    setSelectedAmenities([]);
  };

  const hasActiveFilters = 
    searchQuery !== "" ||
    propertyType !== "all" ||
    priceRange[0] !== 4500 ||
    priceRange[1] !== 5500 ||
    distance !== 10 ||
    selectedAmenities.length > 0;

  const roomTypes = getAllRoomTypes();

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search by location, property name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10"
          />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="h-10 w-10 bg-white hover:bg-gray-100">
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
                    <SelectItem value="all">
                      All Types {typeCounts['all'] !== undefined && `(${typeCounts['all']})`}
                    </SelectItem>
                    {roomTypes.map((type) => {
                      const meta = getRoomTypeMeta(type as RoomType);
                      const count = typeCounts[type] || 0;
                      return (
                        <SelectItem key={type} value={type}>
                          <span className="flex items-center gap-2">
                            <span aria-hidden="true">{meta.icon}</span>
                            <span>{meta.label}</span>
                            {count > 0 && (
                              <span className="text-muted-foreground">({count})</span>
                            )}
                          </span>
                        </SelectItem>
                      );
                    })}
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

      <div className="flex gap-2 flex-wrap items-center">
        <Select value={propertyType} onValueChange={setPropertyType}>
          <SelectTrigger className="w-[160px] h-9">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">
              <span className="flex items-center gap-2">
                <span>All Types</span>
                {typeCounts['all'] !== undefined && (
                  <span className="text-muted-foreground">({typeCounts['all']})</span>
                )}
              </span>
            </SelectItem>
            {roomTypes.map((type) => {
              const meta = getRoomTypeMeta(type as RoomType);
              const count = typeCounts[type] || 0;
              return (
                <SelectItem key={type} value={type}>
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true">{meta.icon}</span>
                    <span>{meta.label}</span>
                    {count > 0 && (
                      <span className="text-muted-foreground">({count})</span>
                    )}
                  </span>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>

        <div className="hidden lg:flex flex-1 text-sm text-muted-foreground items-center gap-3">
          <span>Price: KES {priceRange[0].toLocaleString()} - KES {priceRange[1].toLocaleString()}</span>
          <span>•</span>
          <span>Distance: ≤ {distance} km</span>
        </div>

        {hasActiveFilters && (
          <Button
            variant="outline"
            size="sm"
            onClick={clearFilters}
            className="ml-auto h-9 text-sm"
          >
            <X className="h-4 w-4 mr-1" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
};
