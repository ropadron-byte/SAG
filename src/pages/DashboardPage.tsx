import {
  Car, UserCheck, Leaf, AlertTriangle, Clock, TrendingUp,
  ArrowUpRight, ArrowDownRight, Shield, Activity
} from 'lucide-react';
import type { DashboardStats, Alert, Vehicle } from '../types';
import { mockDashboardStats, mockAlerts, mockVehicles } from '../data/mockData';

interface DashboardPageProps {
  onNavigate: (page: 'vehicles' | 'migration' | 'sag' | 'risk' | 'stay') => void;
}

export default function DashboardPage({ onNavigate }: DashboardPageProps) {
  const stats: DashboardStats = mockDashboardStats;
  const recentAlerts: Alert[] = mockAlerts.slice(0, 4);
  const recentVehicles: Vehicle[] = mockVehicles.slice(0, 5);

  const statusBadge = (status: Vehicle['status']) => {
    const map: Record<Vehicle['status'], string> = {
      pendiente: 'badge-warning',
      en_revision: 'badge-info',
      aprobado: 'badge-success',
      rechazado: 'badge-danger',
      en_cuarentena: 'badge-critical',
    };
    const labels: Record<Vehicle['status'], string> = {
      pendiente: 'Pendiente',
      en_revision: 'En Revisión',
      aprobado: 'Aprobado',
      rechazado: 'Rechazado',
      en_cuarentena: 'Cuarentena',
    };
    return <span className={map[status]}>{labels[status]}</span>;
  };

  const riskBadge = (risk: Vehicle['riskLevel']) => {
    const map: Record<Vehicle['riskLevel'], string> = {
      bajo: 'badge-success',
      medio: 'badge-warning',
      alto: 'badge-danger',
      critico: 'badge-critical',
    };
    const labels: Record<Vehicle['riskLevel'], string> = {
      bajo: 'Bajo',
      medio: 'Medio',
      alto: 'Alto',
      critico: 'Crítico',
    };
    return <span className={map[risk]}>{labels[risk]}</span>;
  };

  const alertSeverityDot = (severity: Alert['severity']) => {
    const colors: Record<Alert['severity'], string> = {
      critical: 'bg-red-500',
      error: 'bg-red-400',
      warning: 'bg-amber-400',
      info: 'bg-blue-400',
    };
    return <div className={`w-2 h-2 rounded-full ${colors[severity]} shrink-0`} />;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="card p-6 border-0 text-white relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #013171 0%, #001f4d 100%)' }}>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-1/2 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="w-5 h-5" style={{ color: '#e8c568' }} />
            <span className="text-blue-200 text-sm font-medium">Panel de Control Operativo</span>
          </div>
          <h2 className="text-2xl font-bold mb-1">Bienvenido al Sistema SIGA</h2>
          <p className="text-blue-200 text-sm max-w-xl">
            Monitoreo en tiempo real de la gestión aduanera integrada. Control de admisión vehicular, migratorio, sanitario y análisis de riesgo.
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button onClick={() => onNavigate('vehicles')} className="stat-card hover:bg-blue-50 group cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
              <Car className="w-5 h-5" style={{ color: '#013171' }} />
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">{stats.vehiclesToday}</p>
          <p className="text-xs text-gray-500">Vehículos Hoy</p>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3 h-3 text-emerald-600" />
            <span className="text-xs text-emerald-600 font-medium">+12%</span>
          </div>
        </button>

        <button onClick={() => onNavigate('vehicles')} className="stat-card hover:bg-amber-50 group cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-amber-700" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-amber-500 transition-colors" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">{stats.vehiclesPending}</p>
          <p className="text-xs text-gray-500">Pendientes</p>
          <div className="flex items-center gap-1 mt-1">
            <ArrowDownRight className="w-3 h-3 text-amber-600" />
            <span className="text-xs text-amber-600 font-medium">Requieren atención</span>
          </div>
        </button>

        <button onClick={() => onNavigate('risk')} className="stat-card hover:bg-red-50 group cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-700" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-red-500 transition-colors" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">{stats.highRiskAlerts}</p>
          <p className="text-xs text-gray-500">Alertas Riesgo Alto</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-xs text-red-600 font-medium">Acción inmediata</span>
          </div>
        </button>

        <button onClick={() => onNavigate('stay')} className="stat-card hover:bg-orange-50 group cursor-pointer">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
              <Shield className="w-5 h-5 text-orange-700" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-gray-300 group-hover:text-orange-500 transition-colors" />
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-3">{stats.overstays}</p>
          <p className="text-xs text-gray-500">Permanencia Excedida</p>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3 h-3 text-red-600" />
            <span className="text-xs text-red-600 font-medium">Crítico</span>
          </div>
        </button>
      </div>

      {/* Secondary Stats Row */}
      <div className="grid grid-cols-3 gap-4">
        <button onClick={() => onNavigate('migration')} className="card p-4 flex items-center gap-3 hover:bg-blue-50/50 cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
            <UserCheck className="w-5 h-5 text-indigo-700" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{stats.migrationPending}</p>
            <p className="text-xs text-gray-500">Migratorio Pendiente</p>
          </div>
        </button>

        <button onClick={() => onNavigate('sag')} className="card p-4 flex items-center gap-3 hover:bg-green-50/50 cursor-pointer transition-colors">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
            <Leaf className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{stats.sagPending}</p>
            <p className="text-xs text-gray-500">SAG Pendiente</p>
          </div>
        </button>

        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-green-700" />
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900">{stats.vehiclesApproved}</p>
            <p className="text-xs text-gray-500">Aprobados Hoy</p>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Recent Vehicles */}
        <div className="lg:col-span-3 card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Vehículos Recientes</h3>
            <button onClick={() => onNavigate('vehicles')} className="text-xs font-medium hover:opacity-75" style={{ color: '#013171' }}>
              Ver todos
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header px-4 py-3">Patente</th>
                  <th className="table-header px-4 py-3">Conductor</th>
                  <th className="table-header px-4 py-3">Estado</th>
                  <th className="table-header px-4 py-3">Riesgo</th>
                </tr>
              </thead>
              <tbody>
                {recentVehicles.map(v => (
                  <tr key={v.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="table-cell font-mono font-semibold text-gray-900">{v.plate}</td>
                    <td className="table-cell">{v.driverName}</td>
                    <td className="table-cell">{statusBadge(v.status)}</td>
                    <td className="table-cell">{riskBadge(v.riskLevel)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts */}
        <div className="lg:col-span-2 card overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Alertas Recientes</h3>
            <span className="text-xs text-red-600 font-medium">{recentAlerts.filter(a => !a.read).length} sin leer</span>
          </div>
          <div className="divide-y divide-gray-50">
            {recentAlerts.map(alert => (
              <div key={alert.id} className="px-5 py-3 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start gap-2">
                  {alertSeverityDot(alert.severity)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{alert.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{alert.message}</p>
                    <p className="text-[10px] text-gray-400 mt-1">
                      {new Date(alert.date).toLocaleString('es-CL', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
