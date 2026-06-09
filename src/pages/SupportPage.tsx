import { useState } from 'react';
import { HelpCircle, Plus, Search, MessageSquare, Clock, CheckCircle, AlertCircle, X, Send } from 'lucide-react';
import type { SupportTicket } from '../types';
import { mockTickets } from '../data/mockData';

export default function SupportPage() {
  const [tickets, setTickets] = useState<SupportTicket[]>(mockTickets);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<SupportTicket['status'] | 'all'>('all');
  const [showForm, setShowForm] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [newTicket, setNewTicket] = useState<Partial<SupportTicket>>({
    category: 'Sistema', subject: '', description: '', priority: 'media',
  });

  const filtered = tickets.filter(t => {
    const matchSearch = search === '' ||
      t.subject.toLowerCase().includes(search.toLowerCase()) ||
      t.userName.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || t.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusBadge = (status: SupportTicket['status']) => {
    const map: Record<SupportTicket['status'], string> = {
      abierto: 'badge-warning', en_proceso: 'badge-info',
      resuelto: 'badge-success', cerrado: 'badge-info',
    };
    const labels: Record<SupportTicket['status'], string> = {
      abierto: 'Abierto', en_proceso: 'En Proceso',
      resuelto: 'Resuelto', cerrado: 'Cerrado',
    };
    return <span className={map[status]}>{labels[status]}</span>;
  };

  const priorityBadge = (priority: SupportTicket['priority']) => {
    const map: Record<SupportTicket['priority'], string> = {
      baja: 'badge-success', media: 'badge-warning',
      alta: 'badge-danger', urgente: 'badge-critical',
    };
    const labels: Record<SupportTicket['priority'], string> = {
      baja: 'Baja', media: 'Media', alta: 'Alta', urgente: 'Urgente',
    };
    return <span className={map[priority]}>{labels[priority]}</span>;
  };

  const statusIcon = (status: SupportTicket['status']) => {
    switch (status) {
      case 'abierto': return <AlertCircle className="w-4 h-4 text-amber-600" />;
      case 'en_proceso': return <Clock className="w-4 h-4 text-blue-600" />;
      case 'resuelto': return <CheckCircle className="w-4 h-4 text-emerald-600" />;
      case 'cerrado': return <CheckCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const handleCreate = () => {
    if (!newTicket.subject || !newTicket.description) return;
    const ticket: SupportTicket = {
      id: `T-${String(tickets.length + 1).padStart(3, '0')}`,
      userId: '1', userName: 'Usuario Actual',
      category: newTicket.category || 'Sistema',
      subject: newTicket.subject!,
      description: newTicket.description!,
      status: 'abierto',
      priority: newTicket.priority || 'media',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTickets(prev => [ticket, ...prev]);
    setShowForm(false);
    setNewTicket({ category: 'Sistema', subject: '', description: '', priority: 'media' });
  };

  const updateTicketStatus = (id: string, status: SupportTicket['status']) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, status, updatedAt: new Date().toISOString() } : t));
    if (selectedTicket?.id === id) {
      setSelectedTicket(prev => prev ? { ...prev, status, updatedAt: new Date().toISOString() } : null);
    }
  };

  const openCount = tickets.filter(t => t.status === 'abierto').length;
  const inProgressCount = tickets.filter(t => t.status === 'en_proceso').length;
  const resolvedCount = tickets.filter(t => t.status === 'resuelto').length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Centro de Ayuda</h3>
          <p className="text-sm text-gray-500">Soporte técnico y gestión de incidencias</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Nuevo Ticket
        </button>
      </div>

      {/* FAQ Section */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <HelpCircle className="w-5 h-5" style={{ color: '#013171' }} />
          <h4 className="text-sm font-semibold text-gray-900">Preguntas Frecuentes</h4>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {[
            { q: '¿Cómo registro un nuevo vehículo?', a: 'Vaya a Admisión Vehículos > Nuevo Vehículo y complete el formulario.' },
            { q: '¿Qué hacer ante una alerta de riesgo alto?', a: 'Revise el análisis IA, verifique documentación y coordine con PDI/SAG.' },
            { q: '¿Cómo registro la salida de un vehículo?', a: 'En Permanencia, seleccione el vehículo y presione "Registrar Salida".' },
            { q: '¿Qué significa cuarentena SAG?', a: 'El vehículo requiere inspección adicional por riesgo sanitario detectado.' },
          ].map((faq, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-900">{faq.q}</p>
              <p className="text-xs text-gray-500 mt-1">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
            <AlertCircle className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{openCount}</p>
            <p className="text-xs text-gray-500">Abiertos</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <Clock className="w-5 h-5" style={{ color: '#013171' }} />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{inProgressCount}</p>
            <p className="text-xs text-gray-500">En Proceso</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-emerald-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{resolvedCount}</p>
            <p className="text-xs text-gray-500">Resueltos</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar tickets..." className="input-field pl-10" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value as SupportTicket['status'] | 'all')} className="select-field w-auto">
            <option value="all">Todos los estados</option>
            <option value="abierto">Abierto</option>
            <option value="en_proceso">En Proceso</option>
            <option value="resuelto">Resuelto</option>
            <option value="cerrado">Cerrado</option>
          </select>
        </div>
      </div>

      {/* Tickets List */}
      <div className="space-y-3">
        {filtered.map(t => (
          <div key={t.id} className="card p-4 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedTicket(t)}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                {statusIcon(t.status)}
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.subject}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{t.id} — {t.userName} — {t.category}</p>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1">{t.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {priorityBadge(t.priority)}
                {statusBadge(t.status)}
              </div>
            </div>
            <div className="flex items-center gap-3 mt-2 text-[10px] text-gray-400">
              <span>Creado: {new Date(t.createdAt).toLocaleString('es-CL', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
              <span>Actualizado: {new Date(t.updatedAt).toLocaleString('es-CL', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="card p-12 text-center text-gray-400 text-sm">No se encontraron tickets</div>
        )}
      </div>

      {/* New Ticket Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-900">Nuevo Ticket de Soporte</h3>
              <button onClick={() => setShowForm(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                  <select value={newTicket.category} onChange={e => setNewTicket(p => ({ ...p, category: e.target.value }))} className="select-field">
                    <option value="Sistema">Sistema</option>
                    <option value="Acceso">Acceso</option>
                    <option value="Funcionalidad">Funcionalidad</option>
                    <option value="Reporte">Reporte</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prioridad</label>
                  <select value={newTicket.priority} onChange={e => setNewTicket(p => ({ ...p, priority: e.target.value as SupportTicket['priority'] }))} className="select-field">
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                    <option value="urgente">Urgente</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Asunto *</label>
                <input value={newTicket.subject} onChange={e => setNewTicket(p => ({ ...p, subject: e.target.value }))} className="input-field" placeholder="Describa brevemente el problema" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción *</label>
                <textarea value={newTicket.description} onChange={e => setNewTicket(p => ({ ...p, description: e.target.value }))} className="input-field min-h-[100px] resize-y" placeholder="Detalle del problema o solicitud" />
              </div>
            </div>
            <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
              <button onClick={() => setShowForm(false)} className="btn-secondary">Cancelar</button>
              <button onClick={handleCreate} className="btn-primary flex items-center gap-2">
                <Send className="w-4 h-4" /> Crear Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedTicket(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">{selectedTicket.subject}</h3>
                <p className="text-sm text-gray-500">{selectedTicket.id} — {selectedTicket.userName}</p>
              </div>
              <button onClick={() => setSelectedTicket(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                {statusBadge(selectedTicket.status)}
                {priorityBadge(selectedTicket.priority)}
                <span className="text-xs text-gray-400">{selectedTicket.category}</span>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-sm text-gray-700">{selectedTicket.description}</p>
              </div>

              <div className="text-xs text-gray-400 space-y-1">
                <p>Creado: {new Date(selectedTicket.createdAt).toLocaleString('es-CL')}</p>
                <p>Actualizado: {new Date(selectedTicket.updatedAt).toLocaleString('es-CL')}</p>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Actualizar Estado</p>
                <div className="flex flex-wrap gap-2">
                  {selectedTicket.status !== 'en_proceso' && (
                    <button onClick={() => updateTicketStatus(selectedTicket.id, 'en_proceso')} className="btn-secondary text-xs py-1.5 px-3">
                      <Clock className="w-3 h-3 inline mr-1" /> En Proceso
                    </button>
                  )}
                  {selectedTicket.status !== 'resuelto' && (
                    <button onClick={() => updateTicketStatus(selectedTicket.id, 'resuelto')} className="btn-success text-xs py-1.5 px-3">
                      <CheckCircle className="w-3 h-3 inline mr-1" /> Resuelto
                    </button>
                  )}
                  <button onClick={() => updateTicketStatus(selectedTicket.id, 'cerrado')} className="btn-secondary text-xs py-1.5 px-3">
                    Cerrar
                  </button>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="w-4 h-4 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">Comentarios</span>
                </div>
                <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 italic">
                  No hay comentarios en este ticket aún.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
