export type UserRole = 'admin' | 'aduanero' | 'pdi' | 'sag' | 'supervisor';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export type VehicleStatus = 'pendiente' | 'en_revision' | 'aprobado' | 'rechazado' | 'en_cuarentena';
export type RiskLevel = 'bajo' | 'medio' | 'alto' | 'critico';
export type MigrationStatus = 'pendiente' | 'aprobado' | 'rechazado' | 'en_proceso';
export type SAGStatus = 'pendiente' | 'inspeccionado' | 'aprobado' | 'rechazado';
export type StayStatus = 'en_zona' | 'en_transito' | 'finalizado' | 'excedido';

export interface Vehicle {
  id: string;
  plate: string;
  country: string;
  type: string;
  driverName: string;
  driverDoc: string;
  driverNationality: string;
  entryDate: string;
  entryTime: string;
  status: VehicleStatus;
  riskLevel: RiskLevel;
  cargo: string;
  origin: string;
  destination: string;
  companyId?: string;
  companyName?: string;
}

export interface MigrationRecord {
  id: string;
  vehicleId: string;
  personName: string;
  personDoc: string;
  nationality: string;
  birthDate: string;
  entryType: string;
  status: MigrationStatus;
  inspectionDate?: string;
  observations?: string;
}

export interface SAGDeclaration {
  id: string;
  vehicleId: string;
  declarantName: string;
  declarantDoc: string;
  productType: string;
  productDescription: string;
  quantity: string;
  unit: string;
  originCountry: string;
  hasPhytoSanitary: boolean;
  phytoSanitaryDoc?: string;
  hasZooSanitary: boolean;
  zooSanitaryDoc?: string;
  status: SAGStatus;
  inspectionResult?: string;
  observations?: string;
  inspectionDate?: string;
}

export interface RiskAnalysis {
  id: string;
  vehicleId: string;
  riskLevel: RiskLevel;
  factors: RiskFactor[];
  aiScore: number;
  aiRecommendation: string;
  analysisDate: string;
  analyzedBy: string;
}

export interface RiskFactor {
  category: string;
  description: string;
  weight: number;
  value: number;
}

export interface StayRecord {
  id: string;
  vehicleId: string;
  plate: string;
  driverName: string;
  entryDate: string;
  authorizedDays: number;
  currentStatus: StayStatus;
  exitDate?: string;
  daysRemaining: number;
  zone: string;
}

export interface Alert {
  id: string;
  type: 'vehicle' | 'migration' | 'sag' | 'risk' | 'stay';
  severity: 'info' | 'warning' | 'error' | 'critical';
  title: string;
  message: string;
  date: string;
  read: boolean;
  relatedId?: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  category: string;
  subject: string;
  description: string;
  status: 'abierto' | 'en_proceso' | 'resuelto' | 'cerrado';
  priority: 'baja' | 'media' | 'alta' | 'urgente';
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  vehiclesToday: number;
  vehiclesPending: number;
  vehiclesApproved: number;
  vehiclesRejected: number;
  migrationPending: number;
  sagPending: number;
  highRiskAlerts: number;
  overstays: number;
}

export type ModulePage = 'dashboard' | 'vehicles' | 'migration' | 'sag' | 'risk' | 'stay' | 'reports' | 'support';
