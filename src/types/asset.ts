import { ReactNode } from 'react';
export interface Asset {
  cost: ReactNode;
  id: string;
  name: string;
  category: string;
  serialNumber: string;
  purchaseDate: string;
  purchasePrice: number;
  currentValue: number;
  depreciation: number;
  location: string;
  department: string;
  status: 'active' | 'maintenance' | 'disposed' | 'missing';
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  qrCode: string;
  lastAuditDate: string;
  cost_currency?: string;
  cost_converted?: number | string;
  cost_converted_currency?: string;
  nextMaintenanceDate?: string;
  assignedTo?: string;
  notes?: string;
  images?: string[];
  tags?: string[];
}

export interface AssetCategory {
  id: string;
  name: string;
  depreciationRate: number;
  usefulLife: number;
  icon: string;
}

export interface AuditLog {
  id: string;
  assetId: string;
  action: string;
  timestamp: string;
  user: string;
  details: string;
}

export interface DepreciationCalculation {
  method: 'straight-line' | 'declining-balance' | 'units-of-production';
  annualRate: number;
  remainingLife: number;
  currentValue: number;
  annualDepreciation: number;
}