
export interface ParkingStatus {
  total: number;
  occupied: number;
  free: number;
  slots: {
    id: number;
    isOccupied: boolean;
  }[];
  lastUpdated: string;
}

export enum SlotState {
  EMPTY = 'Empty',
  OCCUPIED = 'Occupied'
}
