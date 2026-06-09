import { useState } from 'react';
import { BarChart3, Download, Filter, TrendingUp, TrendingDown, Users, Car, Leaf, Brain, Clock } from 'lucide-react';

type ReportType = 'vehicles' | 'migration' | 'sag' | 'risk' | 'stay';

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState<ReportType>('vehicles');
  const [dateRange, setDateRange] = useState({ from: '2026-06-01', to: '2026-06-09' });

  const reportTypes: { type: ReportType; label: string; icon: React.ElementType; color: string; bgColor: string }[] = [
    { type: 'vehicles', label: 'Admisión Vehículos', icon: Car, color: 'text-[#013171]', bgColor: 'bg-blue-100' },
    { type: 'migration', label: 'Control Migratorio', icon: Users, color: 'text-indigo-700', bgColor: 'bg-indigo-100' },
    { type: 'sag', label: 'Declaración SAG', icon: Leaf, color: 'text-emerald-700', bgColor: 'bg-emerald-100' },
    { type: 'risk', label: 'Análisis Riesgo', icon: Brain, color: 'text-amber-700', bgColor: 'bg-amber-100' },
    { type: 'stay', label: 'Permanencia', icon: Clock, color: 'text-orange-700', bgColor: 'bg-orange-100' },
  ];

  const mockVehicleData = [
    { label: 'Lunes', aprobados: 12, rechazados: 2, pendientes: 3 },
    { label: 'Martes', aprobados: 15, rechazados: 1, pendientes: 2 },
    { label: 'Miércoles', aprobados: 18, rechazados: 3, pendientes: 4 },
    { label: 'Jueves', aprobados: 14, rechazados: 2, pendientes: 1 },
    { label: 'Viernes', aprobados: 20, rechazados: 1, pendientes: 5 },
    { label: 'Sábado', aprobados: 8, rechazados: 0, pendientes: 1 },
  ];

  const mockMigrationData = [
    { country: 'Argentina', count: 45, approved: 42, rejected: 3 },
    { country: 'Chile', count: 32, approved: 31, rejected: 1 },
    { country: 'Bolivia', count: 18, approved: 15, rejected: 3 },
    { country: 'Perú', count: 12, approved: 11, rejected: 1 },
    { country: 'Brasil', count: 8, approved: 5, rejected: 3 },
  ];

  const mockRiskData = [
    { level: 'Bajo', count: 35, percentage: 55 },
    { level: 'Medio', count: 15, percentage: 24 },
    { level: 'Alto', count: 10, percentage: 16 },
    { level: 'Crítico', count: 3, percentage: 5 },
  ];

  const maxBarValue = Math.max(...mockVehicleData.map(d => d.aprobados + d.rechazados + d.pendientes));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Reportes y Estadísticas</h3>
          <p className="text-sm text-gray-500">Análisis operativo del sistema SIGA</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Download className="w-4 h-4" /> Exportar Reporte
        </button>
      </div>

      {/* Report Type Selector */}
      <div className="grid grid-cols-5 gap-2">
        {reportTypes.map(({ type, label, icon: Icon, color, bgColor }) => (
          <button
            key={type}
            onClick={() => setSelectedReport(type)}
            className={`card p-3 flex flex-col items-center gap-2 cursor-pointer transition-all ${
              selectedReport === type ? 'ring-2 ring-blue-800 shadow-md' : 'hover:shadow-md'
            }`}
          >
            <div className={`w-10 h-10 rounded-lg ${bgColor} flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <span className="text-xs font-medium text-gray-700 text-center">{label}</span>
          </button>
        ))}
      </div>

      {/* Date Range */}
      <div className="card p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700">Período:</span>
          <input type="date" value={dateRange.from} onChange={e => setDateRange(p => ({ ...p, from: e.target.value }))} className="input-field w-auto" />
          <span className="text-gray-400">—</span>
          <input type="date" value={dateRange.to} onChange={e => setDateRange(p => ({ ...p, to: e.target.value }))} className="input-field w-auto" />
        </div>
      </div>

      {/* Report Content */}
      {selectedReport === 'vehicles' && (
        <div className="space-y-5">
          {/* KPI Row */}
          <div className="grid grid-cols-4 gap-4">
            <div className="stat-card">
              <p className="text-xs text-gray-500">Total Vehículos</p>
              <p className="text-2xl font-bold text-gray-900">89</p>
              <div className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-emerald-600" /><span className="text-xs text-emerald-600">+8%</span></div>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Tasa Aprobación</p>
              <p className="text-2xl font-bold text-emerald-700">88%</p>
              <div className="flex items-center gap-1"><TrendingUp className="w-3 h-3 text-emerald-600" /><span className="text-xs text-emerald-600">+2%</span></div>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Tasa Rechazo</p>
              <p className="text-2xl font-bold text-red-700">8%</p>
              <div className="flex items-center gap-1"><TrendingDown className="w-3 h-3 text-red-600" /><span className="text-xs text-red-600">-1%</span></div>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Tiempo Prom.</p>
              <p className="text-2xl font-bold text-gray-900">45min</p>
              <div className="flex items-center gap-1"><TrendingDown className="w-3 h-3 text-emerald-600" /><span className="text-xs text-emerald-600">-5min</span></div>
            </div>
          </div>

          {/* Chart Area */}
          <div className="card p-5">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Vehículos por Día — Semana Actual</h4>
            <div className="flex items-end gap-3 h-48">
              {mockVehicleData.map(d => {
                const total = d.aprobados + d.rechazados + d.pendientes;
                const aprobadosH = (d.aprobados / maxBarValue) * 100;
                const rechazadosH = (d.rechazados / maxBarValue) * 100;
                const pendientesH = (d.pendientes / maxBarValue) * 100;
                return (
                  <div key={d.label} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex flex-col items-center gap-0.5" style={{ height: '160px' }}>
                      <div className="w-full flex-1 flex flex-col justify-end gap-0.5">
                        <div className="w-full bg-emerald-500 rounded-t transition-all" style={{ height: `${aprobadosH}%` }} title={`Aprobados: ${d.aprobados}`} />
                        <div className="w-full bg-amber-400 transition-all" style={{ height: `${pendientesH}%` }} title={`Pendientes: ${d.pendientes}`} />
                        <div className="w-full bg-red-500 rounded-b transition-all" style={{ height: `${rechazadosH}%` }} title={`Rechazados: ${d.rechazados}`} />
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1">{d.label}</span>
                    <span className="text-xs font-semibold text-gray-700">{total}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex items-center gap-4 mt-4 justify-center">
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><div className="w-3 h-3 rounded bg-emerald-500" /> Aprobados</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><div className="w-3 h-3 rounded bg-amber-400" /> Pendientes</span>
              <span className="flex items-center gap-1.5 text-xs text-gray-600"><div className="w-3 h-3 rounded bg-red-500" /> Rechazados</span>
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'migration' && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            <div className="stat-card">
              <p className="text-xs text-gray-500">Total Controles</p>
              <p className="text-2xl font-bold text-gray-900">115</p>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Aprobados</p>
              <p className="text-2xl font-bold text-emerald-700">104</p>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Rechazados</p>
              <p className="text-2xl font-bold text-red-700">11</p>
            </div>
          </div>

          <div className="card p-5">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Controles Migratorios por Nacionalidad</h4>
            <div className="space-y-3">
              {mockMigrationData.map(d => (
                <div key={d.country} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-700 w-24">{d.country}</span>
                  <div className="flex-1 h-6 bg-gray-100 rounded-full overflow-hidden flex">
                    <div className="bg-emerald-500 h-full transition-all" style={{ width: `${(d.approved / d.count) * 100}%` }} title={`Aprobados: ${d.approved}`} />
                    <div className="bg-red-400 h-full transition-all" style={{ width: `${(d.rejected / d.count) * 100}%` }} title={`Rechazados: ${d.rejected}`} />
                  </div>
                  <span className="text-sm font-semibold text-gray-700 w-8 text-right">{d.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'sag' && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            <div className="stat-card">
              <p className="text-xs text-gray-500">Declaraciones</p>
              <p className="text-2xl font-bold text-gray-900">42</p>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Con Certificación</p>
              <p className="text-2xl font-bold text-emerald-700">28</p>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Sin Certificación</p>
              <p className="text-2xl font-bold text-amber-700">14</p>
            </div>
          </div>

          <div className="card p-5">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Distribución por Tipo de Producto</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                <p className="text-sm font-semibold text-green-800">Producto Vegetal</p>
                <p className="text-3xl font-bold text-green-900">24</p>
                <p className="text-xs text-green-600">57% del total</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 border border-orange-100">
                <p className="text-sm font-semibold text-orange-800">Producto Animal</p>
                <p className="text-3xl font-bold text-orange-900">12</p>
                <p className="text-xs text-orange-600">29% del total</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'risk' && (
        <div className="space-y-5">
          <div className="card p-5">
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Distribución de Nivel de Riesgo</h4>
            <div className="space-y-4">
              {mockRiskData.map(d => (
                <div key={d.level}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{d.level}</span>
                    <span className="text-sm font-bold text-gray-900">{d.count} ({d.percentage}%)</span>
                  </div>
                  <div className="w-full h-4 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        d.level === 'Bajo' ? 'bg-emerald-500' :
                        d.level === 'Medio' ? 'bg-amber-400' :
                        d.level === 'Alto' ? 'bg-red-500' :
                        'bg-red-800'
                      }`}
                      style={{ width: `${d.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Eficacia del Sistema IA</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-emerald-700">94%</p>
                <p className="text-xs text-gray-500">Precisión de detección</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold" style={{ color: '#013171' }}>2.3min</p>
                <p className="text-xs text-gray-500">Tiempo promedio análisis</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'stay' && (
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            <div className="stat-card">
              <p className="text-xs text-gray-500">Promedio Permanencia</p>
              <p className="text-2xl font-bold text-gray-900">2.1 días</p>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Excedidos</p>
              <p className="text-2xl font-bold text-red-700">3</p>
            </div>
            <div className="stat-card">
              <p className="text-xs text-gray-500">Tasa Cumplimiento</p>
              <p className="text-2xl font-bold text-emerald-700">92%</p>
            </div>
          </div>

          <div className="card p-5">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Ocupación de Zonas</h4>
            <div className="space-y-3">
              {[
                { zone: 'Zona Primaria', occupied: 12, capacity: 20 },
                { zone: 'Zona de Retención', occupied: 3, capacity: 5 },
                { zone: 'Zona de Cuarentena', occupied: 1, capacity: 3 },
              ].map(z => (
                <div key={z.zone}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{z.zone}</span>
                    <span className="text-xs text-gray-500">{z.occupied}/{z.capacity}</span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        (z.occupied / z.capacity) > 0.8 ? 'bg-red-500' :
                        (z.occupied / z.capacity) > 0.5 ? 'bg-amber-400' :
                        'bg-emerald-500'
                      }`}
                      style={{ width: `${(z.occupied / z.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
