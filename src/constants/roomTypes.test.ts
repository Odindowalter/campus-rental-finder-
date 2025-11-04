import { describe, it, expect } from 'vitest';
import { 
  normalizeRoomType, 
  getRoomTypeMeta, 
  getAllRoomTypes, 
  RoomType 
} from './roomTypes';

describe('Room Types', () => {
  describe('normalizeRoomType', () => {
    it('should normalize bedsitter variations', () => {
      expect(normalizeRoomType('bedsitter')).toBe(RoomType.Bedsitter);
      expect(normalizeRoomType('Bedsitter')).toBe(RoomType.Bedsitter);
      expect(normalizeRoomType('BEDSITTER')).toBe(RoomType.Bedsitter);
      expect(normalizeRoomType('bedsit')).toBe(RoomType.Bedsitter);
    });

    it('should normalize shared room variations', () => {
      expect(normalizeRoomType('shared room')).toBe(RoomType.SharedRoom);
      expect(normalizeRoomType('Shared Room')).toBe(RoomType.SharedRoom);
      expect(normalizeRoomType('share')).toBe(RoomType.SharedRoom);
      expect(normalizeRoomType('shared')).toBe(RoomType.SharedRoom);
    });

    it('should normalize single room variations', () => {
      expect(normalizeRoomType('single room')).toBe(RoomType.SingleRoom);
      expect(normalizeRoomType('Single Room')).toBe(RoomType.SingleRoom);
      expect(normalizeRoomType('single')).toBe(RoomType.SingleRoom);
      expect(normalizeRoomType('1 bedroom')).toBe(RoomType.SingleRoom);
      expect(normalizeRoomType('one bedroom')).toBe(RoomType.SingleRoom);
    });

    it('should normalize 2 bedroom variations', () => {
      expect(normalizeRoomType('2 bedroom')).toBe(RoomType.TwoBedroom);
      expect(normalizeRoomType('2 Bedroom')).toBe(RoomType.TwoBedroom);
      expect(normalizeRoomType('two bedroom')).toBe(RoomType.TwoBedroom);
      expect(normalizeRoomType('2br')).toBe(RoomType.TwoBedroom);
      expect(normalizeRoomType('double')).toBe(RoomType.TwoBedroom);
    });

    it('should map legacy studio to bedsitter', () => {
      expect(normalizeRoomType('studio')).toBe(RoomType.Bedsitter);
      expect(normalizeRoomType('Studio')).toBe(RoomType.Bedsitter);
    });

    it('should map legacy apartment to 2 bedroom', () => {
      expect(normalizeRoomType('apartment')).toBe(RoomType.TwoBedroom);
      expect(normalizeRoomType('Apartment')).toBe(RoomType.TwoBedroom);
    });

    it('should return Other for unknown types', () => {
      expect(normalizeRoomType('penthouse')).toBe(RoomType.Other);
      expect(normalizeRoomType('mansion')).toBe(RoomType.Other);
      expect(normalizeRoomType('random')).toBe(RoomType.Other);
    });

    it('should return Other for undefined or empty input', () => {
      expect(normalizeRoomType()).toBe(RoomType.Other);
      expect(normalizeRoomType('')).toBe(RoomType.Other);
      expect(normalizeRoomType('   ')).toBe(RoomType.Other);
    });

    it('should handle mixed case and extra whitespace', () => {
      expect(normalizeRoomType('  BEDSITTER  ')).toBe(RoomType.Bedsitter);
      expect(normalizeRoomType('  shared ROOM  ')).toBe(RoomType.SharedRoom);
    });
  });

  describe('getRoomTypeMeta', () => {
    it('should return correct metadata for bedsitter', () => {
      const meta = getRoomTypeMeta(RoomType.Bedsitter);
      expect(meta.label).toBe('Bedsitter');
      expect(meta.icon).toBe('🛏️');
      expect(meta.color).toContain('emerald');
    });

    it('should return correct metadata for shared room', () => {
      const meta = getRoomTypeMeta(RoomType.SharedRoom);
      expect(meta.label).toBe('Shared Room');
      expect(meta.icon).toBe('👥');
      expect(meta.color).toContain('purple');
    });

    it('should return correct metadata for single room', () => {
      const meta = getRoomTypeMeta(RoomType.SingleRoom);
      expect(meta.label).toBe('Single Room');
      expect(meta.icon).toBe('🚪');
      expect(meta.color).toContain('blue');
    });

    it('should return correct metadata for 2 bedroom', () => {
      const meta = getRoomTypeMeta(RoomType.TwoBedroom);
      expect(meta.label).toBe('2 Bedroom');
      expect(meta.icon).toBe('🏠');
      expect(meta.color).toContain('teal');
    });

    it('should return correct metadata for other', () => {
      const meta = getRoomTypeMeta(RoomType.Other);
      expect(meta.label).toBe('Other');
      expect(meta.icon).toBe('❓');
      expect(meta.color).toContain('gray');
    });

    it('should return metadata with color and bgColor properties', () => {
      const meta = getRoomTypeMeta(RoomType.Bedsitter);
      expect(meta).toHaveProperty('color');
      expect(meta).toHaveProperty('bgColor');
      expect(meta).toHaveProperty('label');
      expect(meta).toHaveProperty('icon');
    });
  });

  describe('getAllRoomTypes', () => {
    it('should return all room types', () => {
      const types = getAllRoomTypes();
      expect(types).toContain(RoomType.Bedsitter);
      expect(types).toContain(RoomType.SharedRoom);
      expect(types).toContain(RoomType.SingleRoom);
      expect(types).toContain(RoomType.TwoBedroom);
      expect(types).toContain(RoomType.Other);
    });

    it('should return exactly 5 room types', () => {
      const types = getAllRoomTypes();
      expect(types).toHaveLength(5);
    });
  });
});
