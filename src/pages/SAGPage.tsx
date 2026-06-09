import { useState } from 'react';
import { Search, Plus, CheckCircle, XCircle, Eye, AlertTriangle, ShieldCheck, X, FileText } from 'lucide-react';
import type { SAGDeclaration, SAGStatus } from '../types';
import { mockSAGDeclarations, mockVehicles } from '../data/mockData';

export default function SAGPage() {
  const [declarations, setDeclarations] = useState<SAGDeclaration[]>(mockSAGDeclarations);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<SAGStatus | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [selectedDecl, setSelectedDecl] = useState<SAGDeclaration | null>(null);

  const filtered = declarations.filter(d => {
    const matchSearch = search === '' ||
      d.declarantName.toLowerCase().includes(search.toLowerCase()) ||
      d.productDescription.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || d.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusBadge = (status: SAGStatus) => {
    const map: Record<SAGStatus, string> = {
      pendiente: 'badge-warning', inspeccionado: 'badge-info',
      aprobado: 'badge-success', rechazado: 'badge-danger',
    };
    const labels: Record<SAGStatus, string> = {
      pendiente: 'Pendiente', inspeccionado: 'Inspeccionado',
      aprobado: 'Aprobado', rechazado: 'Rechazado',
    };
    return <span className={map[status]}>{labels[status]}</span>;
  };

  const getVehiclePlate = (vehicleId: string) => {
    const v = mockVehicles.find(v => v.id === vehicleId);
    return v ? v.plate : vehicleId;
  };

  const handleAdd = () => {
    const newDecl: SAGDeclaration = {
      id: `S-${String(declarations.length + 1).padStart(3, '0')}`,
      vehicleId: '', declarantName: 'Nuevo Declarante', declarantDoc: '',
      productType: 'Vegetal', productDescription: '', quantity: '',
      unit: 'kg', originCountry: '', hasPhytoSanitary: false,
      hasZooSanitary: false, status: 'pendiente',
    };
    setDeclarations(prev => [newDecl, ...prev]);
    setShowForm(false);
  };

  const updateStatus = (id: string, status: SAGStatus, result?: string, obs?: string) => {
    setDeclarations(prev => prev.map(d => d.id === id ? {
      ...d, status,
      inspectionResult: result || d.inspectionResult,
      observations: obs || d.observations,
      inspectionDate: new Date().toISOString().split('T')[0],
    } : d));
    if (selectedDecl?.id === id) {
      setSelectedDecl(prev => prev ? { ...prev, status, inspectionResult: result || prev.inspectionResult, observations: obs || prev.observations, inspectionDate: new Date().toISOString().split('T')[0] } : null);
    }
  };

  const pendingCount = declarations.filter(d => d.status === 'pendiente').length;
  const inspectedCount = declarations.filter(d => d.status === 'inspeccionado').length;
  const approvedCount = declarations.filter(d => d.status === 'aprobado').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Declaración SAG</h3>
          <p className="text-sm text-gray-500">Servicio Agrícola y Ganadero — Control fitosanitario y zoo-sanitario</p>
        </div>
        <button onClick={handleAdd} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nueva Declaración
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{pendingCount}</p>
            <p className="text-xs text-gray-500">Pendientes</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <FileText className="w-5 h-5" style={{ color: '#013171' }} />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{inspectedCount}</p>
            <p className="text-xs text-gray-500">Inspeccionados</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{approvedCount}</p>
            <p className="text-xs text-gray-500">Aprobados</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por declarante o producto..." className="input-field pl-10" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as SAGStatus | 'all')} className="select-field w-auto">
            <option value="all">Todos los estados</option>
            <option value="pendiente">Pendiente</option>
            <option value="inspeccionado">Inspeccionado</option>
            <option value="aprobado">Aprobado</option>
            <option value="rechazado">Rechazado</option>
          </select>
        </div>
      </div>

      {/* Declarations Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(d => (
          <div key={d.id} className="card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-semibold text-gray-900">{d.id} — {getVehiclePlate(d.vehicleId)}</p>
                <p className="text-xs text-gray-500">{d.declarantName} — {d.declarantDoc}</p>
              </div>
              {statusBadge(d.status)}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${d.productType === 'Vegetal' ? 'bg-green-100 text-green-800' : d.productType === 'Animal' ? 'bg-orange-100 text-orange-800' : 'bg-gray-100 text-gray-700'}`}>
                  {d.productType}
                </span>
                <span className="text-gray-700">{d.productDescription}</span>
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>Cantidad: {d.quantity} {d.unit}</span>
                <span>Origen: {d.originCountry}</span>
              </div>
              <div className="flex items-center gap-3">
                {d.hasPhytoSanitary ? (
                  <span className="flex items-center gap-1 text-xs text-emerald-700"><ShieldCheck className="w-3 h-3" /> Fitosanitario</span>
                ) : null}
                {d.hasZooSanitary ? (
                  <span className="flex items-center gap-1 text-xs text-emerald-700"><ShieldCheck className="w-3 h-3" /> Zoo-sanitario</span>
                ) : null}
                {!d.hasPhytoSanitary && !d.hasZooSanitary && (
                  <span className="flex items-center gap-1 text-xs text-gray-400"><AlertTriangle className="w-3 h-3" /> Sin certificación</span>
                )}
              </div>
              {d.observations && (
                <p className="text-xs text-gray-500 italic mt-1">{d.observations}</p>
              )}
            </div>

            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
              <button onClick={() => setSelectedDecl(d)} className="btn-secondary text-xs py-1.5 px-3">
                <Eye className="w-3 h-3 inline mr-1" /> Ver Detalle
              </button>
              {d.status === 'pendiente' && (
                <>
                  <button onClick={() => updateStatus(d.id, 'aprobado', 'Producto conforme', 'Inspección satisfactoria')} className="btn-success text-xs py-1.5 px-3">
                    <CheckCircle className="w-3 h-3 inline mr-1" /> Aprobar
                  </button>
                  <button onClick={() => updateStatus(d.id, 'rechazado', 'Producto no conforme', 'No cumple requisitos sanitarios')} className="btn-danger text-xs py-1.5 px-3">
                    <XCircle className="w-3 h-3 inline mr-1" /> Rechazar
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-2 card p-12 text-center text-gray-400 text-sm">
            No se encontraron declaraciones
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedDecl && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedDecl(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Detalle Declaración SAG</h3>
                <p className="text-sm text-gray-500 font-mono">{selectedDecl.id}</p>
              </div>
              <button onClick={() => setSelectedDecl(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-gray-900">Vehículo: {getVehiclePlate(selectedDecl.vehicleId)}</p>
                {statusBadge(selectedDecl.status)}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div><span className="text-gray-500">Declarante:</span> <span className="font-medium">{selectedDecl.declarantName}</span></div>
                  <div><span className="text-gray-500">Documento:</span> <span className="font-medium">{selectedDecl.declarantDoc}</span></div>
                  <div><span className="text-gray-500">Tipo Producto:</span> <span className="font-medium">{selectedDecl.productType}</span></div>
                  <div><span className="text-gray-500">País Origen:</span> <span className="font-medium">{selectedDecl.originCountry}</span></div>
                  <div className="col-span-2"><span className="text-gray-500">Descripción:</span> <span className="font-medium">{selectedDecl.productDescription}</span></div>
                  <div><span className="text-gray-500">Cantidad:</span> <span className="font-medium">{selectedDecl.quantity} {selectedDecl.unit}</span></div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-xs">Fitosanitario:</span>
                    {selectedDecl.hasPhytoSanitary ? (
                      <span className="text-emerald-700 text-xs font-medium flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> {selectedDecl.phytoSanitaryDoc}</span>
                    ) : (
                      <span className="text-gray-400 text-xs">No presenta</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500 text-xs">Zoo-sanitario:</span>
                    {selectedDecl.hasZooSanitary ? (
                      <span className="text-emerald-700 text-xs font-medium flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> {selectedDecl.zooSanitaryDoc}</span>
                    ) : (
                      <span className="text-gray-400 text-xs">No presenta</span>
                    )}
                  </div>
                </div>

                {selectedDecl.inspectionResult && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <span className="text-gray-500 text-xs">Resultado inspección:</span>
                    <p className="font-medium text-sm mt-1">{selectedDecl.inspectionResult}</p>
                  </div>
                )}
                {selectedDecl.observations && (
                  <div className="mt-2">
                    <span className="text-gray-500 text-xs">Observaciones:</span>
                    <p className="font-medium text-sm mt-1">{selectedDecl.observations}</p>
                  </div>
                )}
              </div>

              {selectedDecl.status === 'pendiente' && (
                <div className="flex gap-2">
                  <button onClick={() => updateStatus(selectedDecl.id, 'inspeccionado', 'En proceso de inspección', 'Inspección en curso')} className="btn-primary flex-1 text-sm">Inspeccionar</button>
                  <button onClick={() => updateStatus(selectedDecl.id, 'aprobado', 'Producto conforme', 'Cumple requisitos')} className="btn-success flex-1 text-sm">Aprobar</button>
                  <button onClick={() => updateStatus(selectedDecl.id, 'rechazado', 'Producto no conforme', 'No cumple requisitos')} className="btn-danger flex-1 text-sm">Rechazar</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
