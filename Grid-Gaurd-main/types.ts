
export enum DeviceStatus {
  NORMAL = 'NORMAL',
  FAULT = 'FAULT',
  PAUSED = 'PAUSED',
  ISOLATED = 'ISOLATED',
}

export enum FaultType {
  NONE = 'NONE',
  OPEN_CIRCUIT = 'OPEN_CIRCUIT',
  SHORT_CIRCUIT = 'SHORT_CIRCUIT',
  LINE_TO_GROUND = 'LINE_TO_GROUND',
}

export interface Location {
  lat: number;
  lon: number;
  name: string;
}

export interface CurrentDataPoint {
  time: number;
  current: number;
}

export interface Device {
  id: string;
  name: string;
  location: Location;
  status: DeviceStatus;
  faultType: FaultType;
  currentHistory: CurrentDataPoint[];
  currentReading: number;
}

export interface GeminiAnalysis {
  summary: string;
  potentialCauses: string[];
  safetyPrecautions: string[];
}
