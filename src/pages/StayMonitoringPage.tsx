import { useState } from 'react';
import { Search, Clock, AlertTriangle, CheckCircle, MapPin, Eye, X } from 'lucide-react';
import type { StayRecord, StayStatus } from '../types';
import { mockStayRecords } from '../data/mockData';

export default function StayMonitoringPage() {
  const [records, setRecords] = useState<StayRecord[]>(mockStayRecords);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<StayStatus | 'all'>('all');
  const [selectedRecord, setSelectedRecord] = useState<StayRecord | null>(null);

  const filtered = records.filter(r => {
    const matchSearch = search === '' ||
      r.plate.toLowerCase().includes(search.toLowerCase()) ||
      r.driverName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || r.currentStatus === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusBadge = (status: StayStatus) => {
    const map: Record<StayStatus, string> = {
      en_zona: 'badge-info', en_transito: 'badge-warning',
      finalizado: 'badge-success', excedido: 'badge-danger',
    };
    const labels: Record<StayStatus, string> = {
      en_zona: 'En Zona', en_transito: 'En Tránsito',
      finalizado: 'Finalizado', excedido: 'Excedido',
    };
    return <span className={map[status]}>{labels[status]}</span>;
  };

  const handleRegisterExit = (id: string) => {
    setRecords(prev => prev.map(r => r.id === id ? {
      ...r, currentStatus: 'finalizado' as StayStatus,
      exitDate: new Date().toISOString().split('T')[0],
      daysRemaining: 0,
    } : r));
    if (selectedRecord?.id === id) {
      setSelectedRecord(prev => prev ? { ...prev, currentStatus: 'finalizado' as StayStatus, exitDate: new Date().toISOString().split('T')[0], daysRemaining: 0 } : null);
    }
  };

  const overstayedCount = records.filter(r => r.currentStatus === 'excedido').length;
  const inZoneCount = records.filter(r => r.currentStatus === 'en_zona').length;
  const inTransitCount = records.filter(r => r.currentStatus === 'en_transito').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h3 className="text-lg font-bold text-gray-900">Monitoreo de Permanencia</h3>
        <p className="text-sm text-gray-500">Control de tiempo de permanencia en zona primaria aduanera</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <MapPin className="w-5 h-5" style={{ color: '#013171' }} />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{inZoneCount}</p>
            <p className="text-xs text-gray-500">En Zona Primaria</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
            <Clock className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{inTransitCount}</p>
            <p className="text-xs text-gray-500">En Tránsito</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{overstayedCount}</p>
            <p className="text-xs text-gray-500">Permanencia Excedida</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por patente o conductor..." className="input-field pl-10" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as StayStatus | 'all')} className="select-field w-auto">
            <option value="all">Todos los estados</option>
            <option value="en_zona">En Zona</option>
            <option value="en_transito">En Tránsito</option>
            <option value="finalizado">Finalizado</option>
            <option value="excedido">Excedido</option>
          </select>
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(r => (
          <div key={r.id} className={`card p-5 hover:shadow-md transition-shadow ${r.currentStatus === 'excedido' ? 'border-red-200 border-2' : ''}`}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-lg font-bold font-mono text-gray-900">{r.plate}</p>
                <p className="text-xs text-gray-500">{r.driverName}</p>
              </div>
              {statusBadge(r.currentStatus)}
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-3.5 h-3.5 text-gray-400" />
                <span>{r.zone}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-3.5 h-3.5 text-gray-400" />
                <span>Ingreso: {r.entryDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-xs">Días autorizados: {r.authorizedDays}</span>
                <span className={`text-sm font-bold ${
                  r.daysRemaining < 0 ? 'text-red-700' :
                  r.daysRemaining === 0 ? 'text-amber-600' :
                  r.daysRemaining <= 1 ? 'text-amber-600' :
                  'text-emerald-600'
                }`}>
                  {r.daysRemaining < 0
                    ? `Excedido ${Math.abs(r.daysRemaining)} día(s)`
                    : r.daysRemaining === 0
                    ? 'Último día'
                    : `${r.daysRemaining} día(s) restante(s)`
                  }
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    r.daysRemaining < 0 ? 'bg-red-500' :
                    r.daysRemaining <= 1 ? 'bg-amber-500' :
                    'bg-emerald-500'
                  }`}
                  style={{
                    width: r.daysRemaining < 0 ? '100%' :
                      `${Math.max(0, ((r.authorizedDays - r.daysRemaining) / r.authorizedDays) * 100)}%`
                  }}
                />
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-2">
              <button onClick={() => setSelectedRecord(r)} className="btn-secondary text-xs py-1.5 px-3">
                <Eye className="w-3 h-3 inline mr-1" /> Detalle
              </button>
              {(r.currentStatus === 'en_zona' || r.currentStatus === 'en_transito') && (
                <button onClick={() => handleRegisterExit(r.id)} className="btn-success text-xs py-1.5 px-3">
                  <CheckCircle className="w-3 h-3 inline mr-1" /> Registrar Salida
                </button>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 card p-12 text-center text-gray-400 text-sm">No se encontraron registros</div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedRecord(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Detalle Permanencia</h3>
              <button onClick={() => setSelectedRecord(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-2xl font-bold font-mono text-gray-900">{selectedRecord.plate}</p>
                {statusBadge(selectedRecord.currentStatus)}
              </div>

              <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                <div><span className="text-gray-500">Conductor:</span> <span className="font-medium">{selectedRecord.driverName}</span></div>
                <div><span className="text-gray-500">Zona:</span> <span className="font-medium">{selectedRecord.zone}</span></div>
                <div><span className="text-gray-500">Fecha ingreso:</span> <span className="font-medium">{selectedRecord.entryDate}</span></div>
                <div><span className="text-gray-500">Días autorizados:</span> <span className="font-medium">{selectedRecord.authorizedDays}</span></div>
                <div>
                  <span className="text-gray-500">Estado:</span>{' '}
                  <span className={`font-bold ${
                    selectedRecord.daysRemaining < 0 ? 'text-red-700' :
                    selectedRecord.daysRemaining <= 1 ? 'text-amber-600' : 'text-emerald-600'
                  }`}>
                    {selectedRecord.daysRemaining < 0
                      ? `EXCEDIDO por ${Math.abs(selectedRecord.daysRemaining)} día(s)`
                      : `${selectedRecord.daysRemaining} día(s) restante(s)`
                    }
                  </span>
                </div>
                {selectedRecord.exitDate && (
                  <div><span className="text-gray-500">Fecha salida:</span> <span className="font-medium">{selectedRecord.exitDate}</span></div>
                )}
              </div>

              {(selectedRecord.currentStatus === 'en_zona' || selectedRecord.currentStatus === 'en_transito') && (
                <button onClick={() => handleRegisterExit(selectedRecord.id)} className="btn-success w-full">
                  <CheckCircle className="w-4 h-4 inline mr-2" /> Registrar Salida
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
