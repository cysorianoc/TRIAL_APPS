import { type InputParams, type CalculationResults, FoundationType } from '../types';
import { UNIT_WEIGHT_OF_WATER } from '../constants';

export function calculateBearingCapacity(params: InputParams): CalculationResults {
  const { foundationType, width, depth, cohesion, phi, unitWeight, waterTableDepth, safetyFactor } = params;

  // 1. Calculate Bearing Capacity Factors (Nc, Nq, Ngamma)
  let Nc: number, Nq: number, Ngamma: number;

  if (phi === 0) {
    Nc = 5.7;
    Nq = 1.0;
    Ngamma = 0.0;
  } else {
    const phiRad = phi * (Math.PI / 180);
    const tanPhi = Math.tan(phiRad);
    const tan45PhiOver2 = Math.tan((45 + phi / 2) * (Math.PI / 180));
    
    Nq = Math.exp(Math.PI * tanPhi) * Math.pow(tan45PhiOver2, 2);
    Nc = (Nq - 1) / tanPhi;
    Ngamma = 2 * (Nq + 1) * tanPhi; // Based on Vesic's suggestion, commonly used with Terzaghi's equation
  }

  // 2. Calculate effective overburden pressure (q) with water table correction
  const gammaSub = unitWeight - UNIT_WEIGHT_OF_WATER;
  let q: number;

  if (waterTableDepth <= 0) { // Water at or above ground surface
    q = Math.max(0, gammaSub * depth);
  } else if (waterTableDepth < depth) { // Water table within foundation depth
    q = unitWeight * waterTableDepth + gammaSub * (depth - waterTableDepth);
  } else { // Water table at or below foundation base
    q = unitWeight * depth;
  }
  q = Math.max(0, q);


  // 3. Calculate effective unit weight (gamma_eff) for the third term
  let gammaEffective: number;

  if (waterTableDepth <= depth) { // Water table at or above base
    gammaEffective = Math.max(0, gammaSub);
  } else if (waterTableDepth < depth + width) { // Water table within influence zone (B) below base
    gammaEffective = gammaSub + ((waterTableDepth - depth) / width) * (unitWeight - gammaSub);
    gammaEffective = Math.max(0, gammaEffective);
  } else { // Water table is deep
    gammaEffective = unitWeight;
  }

  // 4. Calculate Ultimate Bearing Capacity (q_ult)
  const term1 = cohesion * Nc;
  const term2 = q * Nq;
  const term3 = 0.5 * gammaEffective * width * Ngamma;

  let ultimateBearingCapacity: number;

  switch (foundationType) {
    case FoundationType.STRIP:
      ultimateBearingCapacity = term1 + term2 + term3;
      break;
    case FoundationType.SQUARE:
      ultimateBearingCapacity = 1.3 * term1 + term2 + 0.8 * term3; // 0.4*gamma*B*Ngamma = 0.8 * (0.5*gamma*B*Ngamma)
      break;
    case FoundationType.CIRCULAR:
      ultimateBearingCapacity = 1.3 * term1 + term2 + 0.6 * term3; // 0.3*gamma*B*Ngamma = 0.6 * (0.5*gamma*B*Ngamma)
      break;
    default:
      throw new Error('Unknown foundation type');
  }

  // 5. Calculate Allowable Bearing Capacity (q_all)
  const allowableBearingCapacity = ultimateBearingCapacity / safetyFactor;

  return {
    Nc,
    Nq,
    Ngamma,
    q,
    gammaEffective,
    ultimateBearingCapacity,
    allowableBearingCapacity,
  };
}