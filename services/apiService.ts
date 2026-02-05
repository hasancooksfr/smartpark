
import { ParkingStatus } from '../types';

/**
 * Parses the raw hardware string.
 * Format: total=3&occupied=2&slot1=1&slot2=0&slot3=1
 */
export const parseHardwareString = (raw: string): ParkingStatus => {
  const params = new URLSearchParams(raw);
  const total = parseInt(params.get('total') || '0');
  const occupied = parseInt(params.get('occupied') || '0');
  
  // Dynamically find all slot parameters (slot1, slot2, etc.)
  const slots: { id: number; isOccupied: boolean }[] = [];
  params.forEach((value, key) => {
    if (key.startsWith('slot')) {
      const id = parseInt(key.replace('slot', ''));
      slots.push({
        id,
        isOccupied: value === '1'
      });
    }
  });

  // Sort slots by ID for consistent UI display
  slots.sort((a, b) => a.id - b.id);

  return {
    total,
    occupied,
    free: total - occupied,
    slots,
    lastUpdated: new Date().toLocaleTimeString()
  };
};

/**
 * Attempts to fetch data from a real endpoint.
 * Note: Hardware typically POSTs to a server. This dashboard 
 * would then GET the latest state from that server's /status endpoint.
 */
export const fetchParkingData = async (endpoint: string = '/status'): Promise<ParkingStatus> => {
  try {
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error('Network response was not ok');
    const rawData = await response.text();
    return parseHardwareString(rawData);
  } catch (error) {
    throw error;
  }
};
