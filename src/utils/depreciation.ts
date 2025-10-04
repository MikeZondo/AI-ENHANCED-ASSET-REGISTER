import { DepreciationCalculation } from '@/types/asset';

export const calculateStraightLineDepreciation = (
  purchasePrice: number,
  usefulLife: number,
  currentAge: number
): DepreciationCalculation => {
  const annualDepreciation = purchasePrice / usefulLife;
  const totalDepreciation = annualDepreciation * currentAge;
  const currentValue = Math.max(0, purchasePrice - totalDepreciation);
  const remainingLife = Math.max(0, usefulLife - currentAge);

  return {
    method: 'straight-line',
    annualRate: (1 / usefulLife) * 100,
    remainingLife,
    currentValue,
    annualDepreciation
  };
};

export const calculateDecliningBalanceDepreciation = (
  purchasePrice: number,
  depreciationRate: number,
  currentAge: number
): DepreciationCalculation => {
  const rate = depreciationRate / 100;
  let currentValue = purchasePrice;
  
  for (let i = 0; i < currentAge; i++) {
    currentValue = currentValue * (1 - rate);
  }
  
  const annualDepreciation = currentValue * rate;
  const remainingLife = Math.log(0.1) / Math.log(1 - rate); // Assuming 10% residual value

  return {
    method: 'declining-balance',
    annualRate: depreciationRate,
    remainingLife,
    currentValue: Math.max(0, currentValue),
    annualDepreciation
  };
};

export const getAssetAge = (purchaseDate: string): number => {
  const purchase = new Date(purchaseDate);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - purchase.getTime());
  const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);
  return Math.floor(diffYears);
};

export const predictMaintenanceNeeds = (asset: any): string[] => {
  const predictions: string[] = [];
  const age = getAssetAge(asset.purchaseDate);
  
  if (age > 3 && asset.category === 'IT Equipment') {
    predictions.push('Consider hardware refresh cycle');
  }
  
  if (asset.condition === 'fair') {
    predictions.push('Schedule preventive maintenance');
  }
  
  if (asset.currentValue < asset.purchasePrice * 0.2) {
    predictions.push('Consider replacement planning');
  }
  
  return predictions;
};