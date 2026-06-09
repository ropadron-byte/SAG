import { useState } from 'react';
import { Plus, Search, Filter, Eye, Edit, CheckCircle, XCircle, X } from 'lucide-react';
import type { Vehicle, VehicleStatus, RiskLevel } from '../types';
import { mockVehicles } from '../data/mockData';

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>(mockVehicles);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<VehicleStatus | 'all'>('all');
  const [filterRisk, setFilterRisk] = useState<RiskLevel | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    plate: '', country: '', type: 'Camión', driverName: '', driverDoc: '',
    driverNationality: '', cargo: '', origin: '', destination: '',
    companyId: '', companyName: '', riskLevel: 'bajo', status: 'pendiente',
  });

  const filtered = vehicles.filter(v => {
    const matchSearch = search === '' ||
      v.plate.toLowerCase().includes(search.toLowerCase()) ||
      v.driverName.toLowerCase().includes(search.toLowerCase()) ||
      v.cargo.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || v.status === filterStatus;
    const matchRisk = filterRisk === 'all' || v.riskLevel === filterRisk;
    return matchSearch && matchStatus && matchRisk;
  });

  const statusBadge = (status: VehicleStatus) => {
    const map: Record<VehicleStatus, string> = {
      pendiente: 'badge-warning', en_revision: 'badge-info',
      aprobado: 'badge-success', rechazado: 'badge-danger', en_cuarentena: 'badge-critical',
    };
    const labels: Record<VehicleStatus, string> = {
      pendiente: 'Pendiente', en_revision: 'En Revisión',
      aprobado: 'Aprobado', rechazado: 'Rechazado', en_cuarentena: 'Cuarentena',
    };
    return <span className={map[status]}>{labels[status]}</span>;
  };

  const riskBadge = (risk: RiskLevel) => {
    const map: Record<RiskLevel, string> = {
      bajo: 'badge-success', medio: 'badge-warning', alto: 'badge-danger', critico: 'badge-critical',
    };
    const labels: Record<RiskLevel, string> = { bajo: 'Bajo', medio: 'Medio', alto: 'Alto', critico: 'Crítico' };
    return <span className={map[risk]}>{labels[risk]}</span>;
  };

  const handleAddVehicle = () => {
    if (!formData.plate || !formData.driverName) return;
    const newVehicle: Vehicle = {
      id: `V-${String(vehicles.length + 1).padStart(3, '0')}`,
      plate: formData.plate!.toUpperCase(),
      country: formData.country || 'Chile',
      type: formData.type || 'Camión',
      driverName: formData.driverName!,
      driverDoc: formData.driverDoc || '',
      driverNationality: formData.driverNationality || '',
      entryDate: new Date().toISOString().split('T')[0],
      entryTime: new Date().toTimeString().slice(0, 5),
      status: 'pendiente',
      riskLevel: (formData.riskLevel as RiskLevel) || 'bajo',
      cargo: formData.cargo || '',
      origin: formData.origin || '',
      destination: formData.destination || '',
      companyId: formData.companyId,
      companyName: formData.companyName,
    };
    setVehicles(prev => [newVehicle, ...prev]);
    setShowForm(false);
    resetForm();
  };

  const updateVehicleStatus = (id: string, status: VehicleStatus) => {
    setVehicles(prev => prev.map(v => v.id === id ? { ...v, status } : v));
    if (selectedVehicle?.id === id) {
      setSelectedVehicle(prev => prev ? { ...prev, status } : null);
    }
  };

  const resetForm = () => {
    setFormData({
      plate: '', country: '', type: 'Camión', driverName: '', driverDoc: '',
      driverNationality: '', cargo: '', origin: '', destination: '',
      companyId: '', companyName: '', riskLevel: 'bajo', status: 'pendiente',
    });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Admisión de Vehículos</h3>
          <p className="text-sm text-gray-500">{vehicles.length} vehículos registrados</p>
        </div>
        <button onClick={() => { setShowForm(true); resetForm(); }} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Vehículo
        </button>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por patente, conductor o carga..."
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={filterStatus}
                onChange={e => setFilterStatus(e.target.value as VehicleStatus | 'all')}
                className="select-field pl-10 pr-8"
              >
                <option value="all">Todos los estados</option>
                <option value="pendiente">Pendiente</option>
                <option value="en_revision">En Revisión</option>
                <option value="aprobado">Aprobado</option>
                <option value="rechazado">Rechazado</option>
                <option value="en_cuarentena">Cuarentena</option>
              </select>
            </div>
            <select
              value={filterRisk}
              onChange={e => setFilterRisk(e.target.value as RiskLevel | 'all')}
              className="select-field"
            >
              <option value="all">Todo riesgo</option>
              <option value="bajo">Bajo</option>
              <option value="medio">Medio</option>
              <option value="alto">Alto</option>
              <option value="critico">Crítico</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="table-header px-4 py-3">ID</th>
                <th className="table-header px-4 py-3">Patente</th>
                <th className="table-header px-4 py-3">Conductor</th>
                <th className="table-header px-4 py-3">Origen</th>
                <th className="table-header px-4 py-3">Carga</th>
                <th className="table-header px-4 py-3">Estado</th>
                <th className="table-header px-4 py-3">Riesgo</th>
                <th className="table-header px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id} className="hover:bg-gray-50/50 transition-colors border-b border-gray-50 last:border-0">
                  <td className="table-cell font-mono text-xs text-gray-500">{v.id}</td>
                  <td className="table-cell font-mono font-semibold text-gray-900">{v.plate}</td>
                  <td className="table-cell">
                    <div>
                      <p className="font-medium text-gray-900">{v.driverName}</p>
                      <p className="text-xs text-gray-400">{v.driverDoc}</p>
                    </div>
                  </td>
                  <td className="table-cell text-xs">{v.origin} ({v.country})</td>
                  <td className="table-cell text-xs max-w-[150px] truncate">{v.cargo}</td>
                  <td className="table-cell">{statusBadge(v.status)}</td>
                  <td className="table-cell">{riskBadge(v.riskLevel)}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setSelectedVehicle(v)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                        title="Ver detalle"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => updateVehicleStatus(v.id, 'en_revision')}
                        className="p-1.5 text-gray-400 hover:text-amber-600 rounded-lg hover:bg-amber-50 transition-colors"
                        title="Enviar a revisión"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => updateVehicleStatus(v.id, 'aprobado')}
                        className="p-1.5 text-gray-400 hover:text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
                        title="Aprobar"
                      >
                        <CheckCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => updateVehicleStatus(v.id, 'rechazado')}
                        className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                        title="Rechazar"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-400 text-sm">
                    No se encontraron vehículos con los filtros aplicados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Vehicle Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Registrar Nuevo Vehículo</h3>
              <button onClick={() => setShowForm(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Patente *</label>
                  <input value={formData.plate} onChange={e => setFormData(p => ({ ...p, plate: e.target.value.toUpperCase() }))} className="input-field" placeholder="ABC-123" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">País</label>
                  <select value={formData.country} onChange={e => setFormData(p => ({ ...p, country: e.target.value }))} className="select-field">
                    <option value="">Seleccionar</option>
                    <option value="Chile">Chile</option>
                    <option value="Argentina">Argentina</option>
                    <option value="Bolivia">Bolivia</option>
                    <option value="Perú">Perú</option>
                    <option value="Brasil">Brasil</option>
                    <option value="Colombia">Colombia</option>
                    <option value="Ecuador">Ecuador</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo Vehículo</label>
                  <select value={formData.type} onChange={e => setFormData(p => ({ ...p, type: e.target.value }))} className="select-field">
                    <option value="Camión">Camión</option>
                    <option value="Furgón">Furgón</option>
                    <option value="Automóvil">Automóvil</option>
                    <option value="Bus">Bus</option>
                    <option value="Motocicleta">Motocicleta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nivel Riesgo</label>
                  <select value={formData.riskLevel} onChange={e => setFormData(p => ({ ...p, riskLevel: e.target.value as RiskLevel }))} className="select-field">
                    <option value="bajo">Bajo</option>
                    <option value="medio">Medio</option>
                    <option value="alto">Alto</option>
                    <option value="critico">Crítico</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Conductor *</label>
                  <input value={formData.driverName} onChange={e => setFormData(p => ({ ...p, driverName: e.target.value }))} className="input-field" placeholder="Nombre completo" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Documento Conductor</label>
                  <input value={formData.driverDoc} onChange={e => setFormData(p => ({ ...p, driverDoc: e.target.value }))} className="input-field" placeholder="RUT / Pasaporte" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nacionalidad</label>
                  <input value={formData.driverNationality} onChange={e => setFormData(p => ({ ...p, driverNationality: e.target.value }))} className="input-field" placeholder="Nacionalidad" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Carga</label>
                  <input value={formData.cargo} onChange={e => setFormData(p => ({ ...p, cargo: e.target.value }))} className="input-field" placeholder="Descripción de carga" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Origen</label>
                  <input value={formData.origin} onChange={e => setFormData(p => ({ ...p, origin: e.target.value }))} className="input-field" placeholder="Ciudad de origen" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Destino</label>
                  <input value={formData.destination} onChange={e => setFormData(p => ({ ...p, destination: e.target.value }))} className="input-field" placeholder="Ciudad de destino" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">RUT Empresa</label>
                  <input value={formData.companyId} onChange={e => setFormData(p => ({ ...p, companyId: e.target.value }))} className="input-field" placeholder="RUT Empresa (opcional)" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Empresa</label>
                  <input value={formData.companyName} onChange={e => setFormData(p => ({ ...p, companyName: e.target.value }))} className="input-field" placeholder="Razón social (opcional)" />
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowForm(false)} className="btn-secondary">Cancelar</button>
              <button onClick={handleAddVehicle} className="btn-primary">Registrar Vehículo</button>
            </div>
          </div>
        </div>
      )}

      {/* Vehicle Detail Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedVehicle(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Detalle Vehículo</h3>
                <p className="text-sm text-gray-500 font-mono">{selectedVehicle.id}</p>
              </div>
              <button onClick={() => setSelectedVehicle(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold font-mono text-gray-900">{selectedVehicle.plate}</p>
                  <p className="text-sm text-gray-500">{selectedVehicle.country} — {selectedVehicle.type}</p>
                </div>
                <div className="text-right space-y-1">
                  {statusBadge(selectedVehicle.status)}
                  <div className="block mt-1">{riskBadge(selectedVehicle.riskLevel)}</div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-gray-500">Conductor:</span> <span className="font-medium text-gray-900">{selectedVehicle.driverName}</span></div>
                  <div><span className="text-gray-500">Documento:</span> <span className="font-medium text-gray-900">{selectedVehicle.driverDoc}</span></div>
                  <div><span className="text-gray-500">Nacionalidad:</span> <span className="font-medium text-gray-900">{selectedVehicle.driverNationality}</span></div>
                  <div><span className="text-gray-500">Ingreso:</span> <span className="font-medium text-gray-900">{selectedVehicle.entryDate} {selectedVehicle.entryTime}</span></div>
                  <div><span className="text-gray-500">Origen:</span> <span className="font-medium text-gray-900">{selectedVehicle.origin}</span></div>
                  <div><span className="text-gray-500">Destino:</span> <span className="font-medium text-gray-900">{selectedVehicle.destination}</span></div>
                  <div className="col-span-2"><span className="text-gray-500">Carga:</span> <span className="font-medium text-gray-900">{selectedVehicle.cargo}</span></div>
                  {selectedVehicle.companyName && (
                    <div className="col-span-2"><span className="text-gray-500">Empresa:</span> <span className="font-medium text-gray-900">{selectedVehicle.companyName} ({selectedVehicle.companyId})</span></div>
                  )}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Acciones Rápidas</p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => updateVehicleStatus(selectedVehicle.id, 'en_revision')} className="btn-secondary text-xs py-1.5 px-3">Enviar a Revisión</button>
                  <button onClick={() => updateVehicleStatus(selectedVehicle.id, 'aprobado')} className="btn-success text-xs py-1.5 px-3">Aprobar</button>
                  <button onClick={() => updateVehicleStatus(selectedVehicle.id, 'rechazado')} className="btn-danger text-xs py-1.5 px-3">Rechazar</button>
                  <button onClick={() => updateVehicleStatus(selectedVehicle.id, 'en_cuarentena')} className="btn-secondary text-xs py-1.5 px-3 border-orange-300 text-orange-700 hover:bg-orange-50">Cuarentena</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
