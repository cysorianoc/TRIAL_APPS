export enum FoundationType {
  STRIP = 'strip',
  SQUARE = 'square',
  CIRCULAR = 'circular',
}

export interface InputParams {
  foundationType: FoundationType;
  width: number; // B or D (m)
  depth: number; // Df (m)
  cohesion: number; // c (kPa)
  phi: number; // Angle of Internal Friction (degrees)
  unitWeight: number; // gamma (kN/m^3)
  waterTableDepth: number; // Dw (m)
  safetyFactor: number; // FS
}

export interface CalculationResults {
  Nc: number;
  Nq: number;
  Ngamma: number;
  q: number;
  gammaEffective: number;
  ultimateBearingCapacity: number;
  allowableBearingCapacity: number;
}