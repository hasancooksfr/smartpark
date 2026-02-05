
/**
 * Mocking the hardware communication.
 * Arduino format: total=3&occupied=2&slot1=1&slot2=0&slot3=1
 */

const parseHardwareString = (raw: string) => {
  const params = new URLSearchParams(raw);
  const total = parseInt(params.get('total') || '3');
  const slot1 = params.get('slot1') === '1';
  const slot2 = params.get('slot2') === '1';
  const slot3 = params.get('slot3') === '1';
  
  const occupiedCount = [slot1, slot2, slot3].filter(Boolean).length;

  return {
    total,
    occupied: occupiedCount,
    free: total - occupiedCount,
    slots: [
      { id: 1, isOccupied: slot1 },
      { id: 2, isOccupied: slot2 },
      { id: 3, isOccupied: slot3 },
    ],
    lastUpdated: new Date().toLocaleTimeString()
  };
};

export const fetchParkingData = async () => {
  // Simulating random sensor changes for the demo
  const s1 = Math.random() > 0.5 ? 1 : 0;
  const s2 = Math.random() > 0.5 ? 1 : 0;
  const s3 = Math.random() > 0.5 ? 1 : 0;
  
  const mockRawData = `total=3&slot1=${s1}&slot2=${s2}&slot3=${s3}`;
  
  // Artificial delay to simulate network latency
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return parseHardwareString(mockRawData);
};
