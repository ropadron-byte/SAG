import { useState } from 'react';
import { Search, Plus, CheckCircle, XCircle, Clock, Eye, X } from 'lucide-react';
import type { MigrationRecord, MigrationStatus } from '../types';
import { mockMigrationRecords, mockVehicles } from '../data/mockData';

export default function MigrationPage() {
  const [records, setRecords] = useState<MigrationRecord[]>(mockMigrationRecords);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<MigrationStatus | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<MigrationRecord | null>(null);
  const [formData, setFormData] = useState<Partial<MigrationRecord>>({
    vehicleId: '', personName: '', personDoc: '', nationality: '',
    birthDate: '', entryType: 'Temporal',
  });

  const filtered = records.filter(r => {
    const matchSearch = search === '' ||
      r.personName.toLowerCase().includes(search.toLowerCase()) ||
      r.personDoc.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusBadge = (status: MigrationStatus) => {
    const map: Record<MigrationStatus, string> = {
      pendiente: 'badge-warning', aprobado: 'badge-success',
      rechazado: 'badge-danger', en_proceso: 'badge-info',
    };
    const labels: Record<MigrationStatus, string> = {
      pendiente: 'Pendiente', aprobado: 'Aprobado',
      rechazado: 'Rechazado', en_proceso: 'En Proceso',
    };
    return <span className={map[status]}>{labels[status]}</span>;
  };

  const getVehiclePlate = (vehicleId: string) => {
    const v = mockVehicles.find(v => v.id === vehicleId);
    return v ? v.plate : vehicleId;
  };

  const handleAdd = () => {
    if (!formData.personName || !formData.personDoc) return;
    const newRecord: MigrationRecord = {
      id: `M-${String(records.length + 1).padStart(3, '0')}`,
      vehicleId: formData.vehicleId || '',
      personName: formData.personName!,
      personDoc: formData.personDoc!,
      nationality: formData.nationality || '',
      birthDate: formData.birthDate || '',
      entryType: formData.entryType || 'Temporal',
      status: 'pendiente',
    };
    setRecords(prev => [newRecord, ...prev]);
    setShowForm(false);
    setFormData({ vehicleId: '', personName: '', personDoc: '', nationality: '', birthDate: '', entryType: 'Temporal' });
  };

  const updateStatus = (id: string, status: MigrationStatus, observations?: string) => {
    setRecords(prev => prev.map(r => r.id === id ? {
      ...r, status,
      inspectionDate: new Date().toISOString().split('T')[0],
      observations: observations || r.observations,
    } : r));
    if (selectedRecord?.id === id) {
      setSelectedRecord(prev => prev ? { ...prev, status, inspectionDate: new Date().toISOString().split('T')[0], observations: observations || prev.observations } : null);
    }
  };

  const pendingCount = records.filter(r => r.status === 'pendiente').length;
  const approvedCount = records.filter(r => r.status === 'aprobado').length;
  const rejectedCount = records.filter(r => r.status === 'rechazado').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Control Migratorio (PDI)</h3>
          <p className="text-sm text-gray-500">Verificación migratoria de conductores y ocupantes</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Registro
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
            <Clock className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{pendingCount}</p>
            <p className="text-xs text-gray-500">Pendientes</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{approvedCount}</p>
            <p className="text-xs text-gray-500">Aprobados</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
            <XCircle className="w-5 h-5 text-red-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{rejectedCount}</p>
            <p className="text-xs text-gray-500">Rechazados</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por nombre o documento..." className="input-field pl-10" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as MigrationStatus | 'all')} className="select-field w-auto">
            <option value="all">Todos los estados</option>
            <option value="pendiente">Pendiente</option>
            <option value="en_proceso">En Proceso</option>
            <option value="aprobado">Aprobado</option>
            <option value="rechazado">Rechazado</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="table-header px-4 py-3">ID</th>
                <th className="table-header px-4 py-3">Vehículo</th>
                <th className="table-header px-4 py-3">Nombre</th>
                <th className="table-header px-4 py-3">Documento</th>
                <th className="table-header px-4 py-3">Nacionalidad</th>
                <th className="table-header px-4 py-3">Tipo Ingreso</th>
                <th className="table-header px-4 py-3">Estado</th>
                <th className="table-header px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-gray-50/50 transition-colors border-b border-gray-50 last:border-0">
                  <td className="table-cell font-mono text-xs text-gray-500">{r.id}</td>
                  <td className="table-cell font-mono font-semibold text-gray-900">{getVehiclePlate(r.vehicleId)}</td>
                  <td className="table-cell font-medium text-gray-900">{r.personName}</td>
                  <td className="table-cell text-xs">{r.personDoc}</td>
                  <td className="table-cell text-sm">{r.nationality}</td>
                  <td className="table-cell text-sm">{r.entryType}</td>
                  <td className="table-cell">{statusBadge(r.status)}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelectedRecord(r)} className="p-1.5 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      {r.status === 'pendiente' && (
                        <>
                          <button onClick={() => updateStatus(r.id, 'aprobado', 'Documentación verificada - Autorizado')} className="p-1.5 text-gray-400 hover:text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors" title="Aprobar">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button onClick={() => updateStatus(r.id, 'rechazado', 'Irregularidades en documentación')} className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors" title="Rechazar">
                            <XCircle className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-gray-400 text-sm">No se encontraron registros</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* New Record Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Nuevo Registro Migratorio</h3>
              <button onClick={() => setShowForm(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Vehículo Asociado</label>
                <select value={formData.vehicleId} onChange={e => setFormData(p => ({ ...p, vehicleId: e.target.value }))} className="select-field">
                  <option value="">Seleccionar vehículo</option>
                  {mockVehicles.map(v => (
                    <option key={v.id} value={v.id}>{v.plate} — {v.driverName}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo *</label>
                  <input value={formData.personName} onChange={e => setFormData(p => ({ ...p, personName: e.target.value }))} className="input-field" placeholder="Nombre completo" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Documento *</label>
                  <input value={formData.personDoc} onChange={e => setFormData(p => ({ ...p, personDoc: e.target.value }))} className="input-field" placeholder="RUT / Pasaporte" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nacionalidad</label>
                  <input value={formData.nationality} onChange={e => setFormData(p => ({ ...p, nationality: e.target.value }))} className="input-field" placeholder="Nacionalidad" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fecha Nacimiento</label>
                  <input type="date" value={formData.birthDate} onChange={e => setFormData(p => ({ ...p, birthDate: e.target.value }))} className="input-field" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Ingreso</label>
                <select value={formData.entryType} onChange={e => setFormData(p => ({ ...p, entryType: e.target.value }))} className="select-field">
                  <option value="Temporal">Temporal</option>
                  <option value="Residente">Residente</option>
                  <option value="Diplomático">Diplomático</option>
                  <option value="Turista">Turista</option>
                </select>
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowForm(false)} className="btn-secondary">Cancelar</button>
              <button onClick={handleAdd} className="btn-primary">Registrar</button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedRecord(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Detalle Registro Migratorio</h3>
                <p className="text-sm text-gray-500 font-mono">{selectedRecord.id}</p>
              </div>
              <button onClick={() => setSelectedRecord(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xl font-bold text-gray-900">{selectedRecord.personName}</p>
                {statusBadge(selectedRecord.status)}
              </div>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-gray-500">Documento:</span> <span className="font-medium">{selectedRecord.personDoc}</span></div>
                  <div><span className="text-gray-500">Nacionalidad:</span> <span className="font-medium">{selectedRecord.nationality}</span></div>
                  <div><span className="text-gray-500">Fecha Nac.:</span> <span className="font-medium">{selectedRecord.birthDate}</span></div>
                  <div><span className="text-gray-500">Tipo Ingreso:</span> <span className="font-medium">{selectedRecord.entryType}</span></div>
                  <div><span className="text-gray-500">Vehículo:</span> <span className="font-medium font-mono">{getVehiclePlate(selectedRecord.vehicleId)}</span></div>
                  {selectedRecord.inspectionDate && (
                    <div><span className="text-gray-500">Fecha Insp.:</span> <span className="font-medium">{selectedRecord.inspectionDate}</span></div>
                  )}
                </div>
                {selectedRecord.observations && (
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    <span className="text-gray-500">Observaciones:</span>
                    <p className="font-medium mt-1">{selectedRecord.observations}</p>
                  </div>
                )}
              </div>
              {selectedRecord.status === 'pendiente' && (
                <div className="flex gap-2">
                  <button onClick={() => updateStatus(selectedRecord.id, 'aprobado', 'Documentación verificada')} className="btn-success flex-1">Aprobar Ingreso</button>
                  <button onClick={() => updateStatus(selectedRecord.id, 'rechazado', 'Irregularidades en documentación')} className="btn-danger flex-1">Rechazar</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
