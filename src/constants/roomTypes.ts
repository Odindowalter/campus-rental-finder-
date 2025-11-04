/**
 * Campus Rental Finder - Room Type Constants
 * 
 * 👻 Designed by Freddy (Ghost) Mbithi
 * 🏘️ Standardized room types for Kenyan student housing
 * 
 * @author Fredrick "Freddy" Mbithi
 * @description Single source of truth for all property types
 * @features Type normalization, metadata with icons & colors, backward compatibility
 */

export enum RoomType {
  Bedsitter = 'bedsitter',
  SharedRoom = 'shared_room',
  SingleRoom = 'single_room',
  TwoBedroom = 'two_bedroom',
  Other = 'other'
}

export interface RoomTypeMeta {
  label: string;
  color: string;
  bgColor: string;
  icon: string;
}

export const ROOM_TYPE_META: Record<RoomType, RoomTypeMeta> = {
  [RoomType.Bedsitter]: {
    label: 'Bedsitter',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-100',
    icon: '🛏️'
  },
  [RoomType.SharedRoom]: {
    label: 'Shared Room',
    color: 'text-purple-700',
    bgColor: 'bg-purple-100',
    icon: '👥'
  },
  [RoomType.SingleRoom]: {
    label: 'Single Room',
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
    icon: '🚪'
  },
  [RoomType.TwoBedroom]: {
    label: '2 Bedroom',
    color: 'text-teal-700',
    bgColor: 'bg-teal-100',
    icon: '🏠'
  },
  [RoomType.Other]: {
    label: 'Other',
    color: 'text-gray-700',
    bgColor: 'bg-gray-100',
    icon: '❓'
  }
}

/**
 * Normalizes incoming room type strings to canonical RoomType enum values
 * @param raw - Raw room type string from user input or database
 * @returns Normalized RoomType enum value
 */
export function normalizeRoomType(raw?: string): RoomType {
  if (!raw) return RoomType.Other
  
  const normalized = raw.trim().toLowerCase()
  
  // Bedsitter variations
  if (normalized.includes('bedsit')) return RoomType.Bedsitter
  
  // Shared room variations
  if (normalized.includes('shared') || normalized.includes('share')) {
    return RoomType.SharedRoom
  }
  
  // Single room variations
  if (normalized.includes('single') || normalized.includes('1 bed') || normalized.includes('one bed')) {
    return RoomType.SingleRoom
  }
  
  // 2 bedroom variations
  if (
    normalized.includes('2 bed') ||
    normalized.includes('two bed') ||
    normalized.includes('2br') ||
    normalized.includes('double')
  ) {
    return RoomType.TwoBedroom
  }
  
  // Legacy type mappings for backward compatibility
  if (normalized.includes('studio')) return RoomType.Bedsitter
  if (normalized.includes('apartment')) return RoomType.TwoBedroom
  
  return RoomType.Other
}

/**
 * Gets all available room types as an array
 * @returns Array of all RoomType enum values
 */
export function getAllRoomTypes(): RoomType[] {
  return Object.values(RoomType)
}

/**
 * Gets room type metadata
 * @param type - RoomType enum value
 * @returns Room type metadata (label, color, icon)
 */
export function getRoomTypeMeta(type: RoomType): RoomTypeMeta {
  return ROOM_TYPE_META[type]
}
