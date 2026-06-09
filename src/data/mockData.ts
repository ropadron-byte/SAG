import type {
  Vehicle, MigrationRecord, SAGDeclaration, RiskAnalysis,
  StayRecord, Alert, SupportTicket, DashboardStats, User
} from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'Carlos Mendoza', role: 'admin', avatar: 'CM' },
  { id: '2', name: 'María Fernández', role: 'aduanero', avatar: 'MF' },
  { id: '3', name: 'Juan Soto', role: 'pdi', avatar: 'JS' },
  { id: '4', name: 'Ana López', role: 'sag', avatar: 'AL' },
  { id: '5', name: 'Roberto Díaz', role: 'supervisor', avatar: 'RD' },
];

export const mockVehicles: Vehicle[] = [
  {
    id: 'V-001', plate: 'ABC-123', country: 'Chile', type: 'Camión',
    driverName: 'Pedro Gutiérrez', driverDoc: '12.345.678-9',
    driverNationality: 'Chilena', entryDate: '2026-06-09',
    entryTime: '08:30', status: 'en_revision', riskLevel: 'medio',
    cargo: 'Productos Electrónicos', origin: 'Santiago',
    destination: 'Mendoza', companyId: 'EMP-001', companyName: 'Transportes Andinos S.A.'
  },
  {
    id: 'V-002', plate: 'XYZ-789', country: 'Argentina', type: 'Camión',
    driverName: 'José Martínez', driverDoc: '28.456.123',
    driverNationality: 'Argentina', entryDate: '2026-06-09',
    entryTime: '09:15', status: 'pendiente', riskLevel: 'alto',
    cargo: 'Productos Agrícolas', origin: 'Buenos Aires',
    destination: 'Santiago', companyId: 'EMP-002', companyName: 'Logística del Sur S.R.L.'
  },
  {
    id: 'V-003', plate: 'DEF-456', country: 'Chile', type: 'Furgón',
    driverName: 'Luis Ramírez', driverDoc: '15.678.901-2',
    driverNationality: 'Chilena', entryDate: '2026-06-09',
    entryTime: '07:45', status: 'aprobado', riskLevel: 'bajo',
    cargo: 'Mercancías Generales', origin: 'Valparaíso',
    destination: 'Córdoba'
  },
  {
    id: 'V-004', plate: 'GHI-321', country: 'Brasil', type: 'Camión',
    driverName: 'Carlos Silva', driverDoc: 'BR-456.789.012',
    driverNationality: 'Brasileña', entryDate: '2026-06-08',
    entryTime: '16:20', status: 'rechazado', riskLevel: 'critico',
    cargo: 'Material no declarado', origin: 'São Paulo',
    destination: 'Santiago', companyId: 'EMP-003', companyName: 'Brasil Transport Ltda.'
  },
  {
    id: 'V-005', plate: 'JKL-654', country: 'Perú', type: 'Camión',
    driverName: 'Miguel Flores', driverDoc: 'PE-87654321',
    driverNationality: 'Peruana', entryDate: '2026-06-09',
    entryTime: '10:00', status: 'pendiente', riskLevel: 'bajo',
    cargo: 'Textiles', origin: 'Lima',
    destination: 'Santiago'
  },
  {
    id: 'V-006', plate: 'MNO-987', country: 'Bolivia', type: 'Camión',
    driverName: 'Roberto Quispe', driverDoc: 'BO-1234567',
    driverNationality: 'Boliviana', entryDate: '2026-06-09',
    entryTime: '11:30', status: 'en_cuarentena', riskLevel: 'alto',
    cargo: 'Productos Veterinarios', origin: 'La Paz',
    destination: 'Antofagasta', companyId: 'EMP-004', companyName: 'Bolivia Cargo Express'
  },
  {
    id: 'V-007', plate: 'PQR-111', country: 'Chile', type: 'Automóvil',
    driverName: 'Francisco Herrera', driverDoc: '18.234.567-0',
    driverNationality: 'Chilena', entryDate: '2026-06-09',
    entryTime: '06:00', status: 'aprobado', riskLevel: 'bajo',
    cargo: 'Personal', origin: 'Santiago',
    destination: 'Mendoza'
  },
  {
    id: 'V-008', plate: 'STU-222', country: 'Argentina', type: 'Camión',
    driverName: 'Alejandro Ruiz', driverDoc: '31.567.890',
    driverNationality: 'Argentina', entryDate: '2026-06-08',
    entryTime: '14:10', status: 'aprobado', riskLevel: 'medio',
    cargo: 'Repuestos Automotrices', origin: 'Rosario',
    destination: 'Concepción', companyId: 'EMP-005', companyName: 'Ruiz Hermanos S.A.'
  },
];

export const mockMigrationRecords: MigrationRecord[] = [
  {
    id: 'M-001', vehicleId: 'V-001', personName: 'Pedro Gutiérrez',
    personDoc: '12.345.678-9', nationality: 'Chilena',
    birthDate: '1985-03-15', entryType: 'Temporal',
    status: 'aprobado', inspectionDate: '2026-06-09',
    observations: 'Documentación en regla'
  },
  {
    id: 'M-002', vehicleId: 'V-002', personName: 'José Martínez',
    personDoc: '28.456.123', nationality: 'Argentina',
    birthDate: '1978-07-22', entryType: 'Temporal',
    status: 'pendiente'
  },
  {
    id: 'M-003', vehicleId: 'V-004', personName: 'Carlos Silva',
    personDoc: 'BR-456.789.012', nationality: 'Brasileña',
    birthDate: '1990-11-08', entryType: 'Temporal',
    status: 'rechazado', inspectionDate: '2026-06-08',
    observations: 'Pasaporte con irregularidades detectadas'
  },
  {
    id: 'M-004', vehicleId: 'V-006', personName: 'Roberto Quispe',
    personDoc: 'BO-1234567', nationality: 'Boliviana',
    birthDate: '1982-01-30', entryType: 'Temporal',
    status: 'en_proceso'
  },
  {
    id: 'M-005', vehicleId: 'V-007', personName: 'Francisco Herrera',
    personDoc: '18.234.567-0', nationality: 'Chilena',
    birthDate: '1995-05-12', entryType: 'Residente',
    status: 'aprobado', inspectionDate: '2026-06-09',
    observations: 'Ciudadano chileno, retorno al país'
  },
];

export const mockSAGDeclarations: SAGDeclaration[] = [
  {
    id: 'S-001', vehicleId: 'V-002', declarantName: 'José Martínez',
    declarantDoc: '28.456.123', productType: 'Vegetal',
    productDescription: 'Frutas frescas - Manzanas y Peras',
    quantity: '5000', unit: 'kg', originCountry: 'Argentina',
    hasPhytoSanitary: true, phytoSanitaryDoc: 'FITO-AR-2026-0456',
    hasZooSanitary: false, status: 'pendiente'
  },
  {
    id: 'S-002', vehicleId: 'V-006', declarantName: 'Roberto Quispe',
    declarantDoc: 'BO-1234567', productType: 'Animal',
    productDescription: 'Productos veterinarios - Vacunas',
    quantity: '200', unit: 'unidades', originCountry: 'Bolivia',
    hasPhytoSanitary: false, hasZooSanitary: true,
    zooSanitaryDoc: 'ZOO-BO-2026-0789', status: 'inspeccionado',
    inspectionResult: 'Requiere cuarentena adicional',
    observations: 'Documento zoo-sanitario presenta discrepancias',
    inspectionDate: '2026-06-09'
  },
  {
    id: 'S-003', vehicleId: 'V-003', declarantName: 'Luis Ramírez',
    declarantDoc: '15.678.901-2', productType: 'No Aplica',
    productDescription: 'Mercancías generales - Sin productos de origen agropecuario',
    quantity: '1200', unit: 'kg', originCountry: 'Chile',
    hasPhytoSanitary: false, hasZooSanitary: false, status: 'aprobado',
    inspectionDate: '2026-06-09'
  },
  {
    id: 'S-004', vehicleId: 'V-004', declarantName: 'Carlos Silva',
    declarantDoc: 'BR-456.789.012', productType: 'No Declarado',
    productDescription: 'Material no declarado en manifiesto',
    quantity: 'N/A', unit: 'N/A', originCountry: 'Brasil',
    hasPhytoSanitary: false, hasZooSanitary: false, status: 'rechazado',
    inspectionResult: 'Producto no declarado, posible contrabando',
    observations: 'Intervención SAG - Incoherencia en declaración',
    inspectionDate: '2026-06-08'
  },
];

export const mockRiskAnalyses: RiskAnalysis[] = [
  {
    id: 'R-001', vehicleId: 'V-004', riskLevel: 'critico',
    factors: [
      { category: 'Documental', description: 'Documentación incompleta', weight: 30, value: 95 },
      { category: 'Carga', description: 'Carga no declarada', weight: 35, value: 100 },
      { category: 'Historial', description: 'Antecedentes previos', weight: 20, value: 80 },
      { category: 'Ruta', description: 'Ruta de riesgo', weight: 15, value: 60 },
    ],
    aiScore: 92, aiRecommendation: 'RECHAZAR - Se detectaron inconsistencias graves. Se recomienda inspección física completa y retención del vehículo.',
    analysisDate: '2026-06-08', analyzedBy: 'Sistema IA SIGA'
  },
  {
    id: 'R-002', vehicleId: 'V-002', riskLevel: 'alto',
    factors: [
      { category: 'Documental', description: 'Documentación parcial', weight: 30, value: 45 },
      { category: 'Carga', description: 'Producto agrícola de riesgo', weight: 35, value: 70 },
      { category: 'Historial', description: 'Sin antecedentes', weight: 20, value: 10 },
      { category: 'Ruta', description: 'Ruta estándar', weight: 15, value: 20 },
    ],
    aiScore: 68, aiRecommendation: 'REVISAR - Producto agrícola de origen animal/vegetal requiere inspección SAG. Se sugiere verificación documental completa.',
    analysisDate: '2026-06-09', analyzedBy: 'Sistema IA SIGA'
  },
  {
    id: 'R-003', vehicleId: 'V-006', riskLevel: 'alto',
    factors: [
      { category: 'Documental', description: 'Documento zoo-sanitario con discrepancias', weight: 30, value: 75 },
      { category: 'Carga', description: 'Producto veterinario', weight: 35, value: 65 },
      { category: 'Historial', description: 'Primer ingreso registrato', weight: 20, value: 30 },
      { category: 'Ruta', description: 'Ruta con incidents previos', weight: 15, value: 55 },
    ],
    aiScore: 71, aiRecommendation: 'CUARENTENA - Se recomienda cuarentena preventiva e inspección detallada por SAG. Verificar cadena de frío y documentación zoo-sanitaria.',
    analysisDate: '2026-06-09', analyzedBy: 'Sistema IA SIGA'
  },
  {
    id: 'R-004', vehicleId: 'V-001', riskLevel: 'medio',
    factors: [
      { category: 'Documental', description: 'Documentación en regla', weight: 30, value: 15 },
      { category: 'Carga', description: 'Electrónicos - Control estándar', weight: 35, value: 40 },
      { category: 'Historial', description: 'Operador frecuente', weight: 20, value: 5 },
      { category: 'Ruta', description: 'Ruta habitual', weight: 15, value: 10 },
    ],
    aiScore: 35, aiRecommendation: 'APROBAR CON REVISION - Operador conocido, documentación correcta. Se recomienda revisión estándar de carga.',
    analysisDate: '2026-06-09', analyzedBy: 'Sistema IA SIGA'
  },
  {
    id: 'R-005', vehicleId: 'V-003', riskLevel: 'bajo',
    factors: [
      { category: 'Documental', description: 'Documentación completa', weight: 30, value: 5 },
      { category: 'Carga', description: 'Mercancías generales', weight: 35, value: 10 },
      { category: 'Historial', description: 'Operador confiable OEA', weight: 20, value: 0 },
      { category: 'Ruta', description: 'Ruta estándar', weight: 15, value: 5 },
    ],
    aiScore: 8, aiRecommendation: 'APROBAR - Operador OEA certificado. Documentación completa. Vía verde - liberación automática recomendada.',
    analysisDate: '2026-06-09', analyzedBy: 'Sistema IA SIGA'
  },
];

export const mockStayRecords: StayRecord[] = [
  {
    id: 'E-001', vehicleId: 'V-003', plate: 'DEF-456',
    driverName: 'Luis Ramírez', entryDate: '2026-06-09',
    authorizedDays: 3, currentStatus: 'en_zona', daysRemaining: 3, zone: 'Zona Primaria'
  },
  {
    id: 'E-002', vehicleId: 'V-004', plate: 'GHI-321',
    driverName: 'Carlos Silva', entryDate: '2026-06-08',
    authorizedDays: 2, currentStatus: 'excedido', daysRemaining: -1, zone: 'Zona de Retención'
  },
  {
    id: 'E-003', vehicleId: 'V-008', plate: 'STU-222',
    driverName: 'Alejandro Ruiz', entryDate: '2026-06-08',
    authorizedDays: 5, currentStatus: 'en_transito', daysRemaining: 4, zone: 'Zona Primaria'
  },
  {
    id: 'E-004', vehicleId: 'V-001', plate: 'ABC-123',
    driverName: 'Pedro Gutiérrez', entryDate: '2026-06-09',
    authorizedDays: 3, currentStatus: 'en_zona', daysRemaining: 3, zone: 'Zona Primaria'
  },
  {
    id: 'E-005', vehicleId: 'V-007', plate: 'PQR-111',
    driverName: 'Francisco Herrera', entryDate: '2026-06-09',
    authorizedDays: 1, currentStatus: 'finalizado', exitDate: '2026-06-09', daysRemaining: 0, zone: 'Zona Primaria'
  },
];

export const mockAlerts: Alert[] = [
  {
    id: 'A-001', type: 'risk', severity: 'critical',
    title: 'Vehículo con riesgo crítico detectado',
    message: 'El vehículo GHI-321 (Brasil) presenta riesgo crítico por carga no declarada. Se requiere intervención inmediata.',
    date: '2026-06-08T16:30:00', read: false, relatedId: 'V-004'
  },
  {
    id: 'A-002', type: 'stay', severity: 'error',
    title: 'Permanencia excedida',
    message: 'El vehículo GHI-321 ha excedido su tiempo autorizado de permanencia en zona primaria.',
    date: '2026-06-09T08:00:00', read: false, relatedId: 'V-004'
  },
  {
    id: 'A-003', type: 'sag', severity: 'warning',
    title: 'Inspección SAG pendiente',
    message: 'El vehículo XYZ-789 con carga agrícola requiere inspección SAG antes de autorizar ingreso.',
    date: '2026-06-09T09:20:00', read: false, relatedId: 'V-002'
  },
  {
    id: 'A-004', type: 'vehicle', severity: 'info',
    title: 'Nuevo vehículo registrado',
    message: 'Se ha registrado el vehículo JKL-654 (Perú) en el sistema. Pendiente de revisión.',
    date: '2026-06-09T10:05:00', read: true, relatedId: 'V-005'
  },
  {
    id: 'A-005', type: 'migration', severity: 'warning',
    title: 'Control migratorio pendiente',
    message: 'El conductor del vehículo MNO-987 (Bolivia) requiere verificación migratoria.',
    date: '2026-06-09T11:35:00', read: false, relatedId: 'V-006'
  },
  {
    id: 'A-006', type: 'sag', severity: 'warning',
    title: 'Cuarentena preventiva activada',
    message: 'Se ha activado cuarentena para el vehículo MNO-987 por discrepancias en documentación zoo-sanitaria.',
    date: '2026-06-09T12:00:00', read: false, relatedId: 'V-006'
  },
];

export const mockTickets: SupportTicket[] = [
  {
    id: 'T-001', userId: '2', userName: 'María Fernández',
    category: 'Sistema', subject: 'Error al cargar módulo de vehículos',
    description: 'El módulo de admisión de vehículos presenta lentitud al cargar los formularios de registro.',
    status: 'abierto', priority: 'alta',
    createdAt: '2026-06-08T14:30:00', updatedAt: '2026-06-08T14:30:00'
  },
  {
    id: 'T-002', userId: '3', userName: 'Juan Soto',
    category: 'Acceso', subject: 'Permiso denegado para módulo SAG',
    description: 'No puedo acceder al módulo de declaraciones SAG aunque tengo los permisos asignados.',
    status: 'en_proceso', priority: 'media',
    createdAt: '2026-06-07T09:15:00', updatedAt: '2026-06-08T11:00:00'
  },
  {
    id: 'T-003', userId: '4', userName: 'Ana López',
    category: 'Funcionalidad', subject: 'Solicitud de campo adicional en formulario',
    description: 'Se requiere agregar campo de temperatura de cadena de frío en declaración SAG.',
    status: 'abierto', priority: 'baja',
    createdAt: '2026-06-06T16:45:00', updatedAt: '2026-06-06T16:45:00'
  },
];

export const mockDashboardStats: DashboardStats = {
  vehiclesToday: 6,
  vehiclesPending: 2,
  vehiclesApproved: 3,
  vehiclesRejected: 1,
  migrationPending: 2,
  sagPending: 1,
  highRiskAlerts: 2,
  overstays: 1,
};
