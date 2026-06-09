import { useState } from 'react';
import {
  Shield, LayoutDashboard, Car, UserCheck, Leaf, Brain,
  Clock, BarChart3, HelpCircle, Bell, LogOut, Menu, X, ChevronDown, Lock
} from 'lucide-react';
import type { User, ModulePage, UserRole, Alert } from '../types';
import { mockAlerts } from '../data/mockData';

interface LayoutProps {
  user: User;
  currentPage: ModulePage;
  onNavigate: (page: ModulePage) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const roleAccess: Record<UserRole, ModulePage[]> = {
  admin: ['dashboard', 'vehicles', 'migration', 'sag', 'risk', 'stay', 'reports', 'support'],
  aduanero: ['dashboard', 'vehicles', 'risk', 'stay', 'support'],
  pdi: ['dashboard', 'migration', 'risk', 'support'],
  sag: ['dashboard', 'sag', 'stay', 'support'],
  supervisor: ['dashboard', 'reports', 'stay', 'support'],
};

const navItems: { page: ModulePage; label: string; icon: React.ElementType }[] = [
  { page: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { page: 'vehicles', label: 'Admisión Vehículos', icon: Car },
  { page: 'migration', label: 'Control Migratorio', icon: UserCheck },
  { page: 'sag', label: 'Declaración SAG', icon: Leaf },
  { page: 'risk', label: 'Análisis de Riesgo IA', icon: Brain },
  { page: 'stay', label: 'Permanencia', icon: Clock },
  { page: 'reports', label: 'Reportes', icon: BarChart3 },
  { page: 'support', label: 'Centro de Ayuda', icon: HelpCircle },
];

const visibleNavItems = (role: UserRole) =>
  navItems.filter(item => roleAccess[role].includes(item.page));

export function hasAccess(role: UserRole, page: ModulePage): boolean {
  return roleAccess[role].includes(page);
}

export function AccessDenied({ role, onNavigate }: { role: UserRole; onNavigate: (page: ModulePage) => void }) {
  const roleLabel = {
    admin: 'Administrador',
    aduanero: 'Funcionario Aduanero',
    pdi: 'Control Migratorio (PDI)',
    sag: 'Inspector SAG',
    supervisor: 'Supervisor',
  }[role];

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center fade-in">
      <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-5">
        <Lock className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">Acceso Restringido</h3>
      <p className="text-sm text-gray-500 max-w-sm mb-1">
        Su rol <span className="font-semibold text-gray-700">{roleLabel}</span> no tiene permisos para acceder a este módulo.
      </p>
      <p className="text-xs text-gray-400 mb-6">Contacte al administrador si requiere acceso adicional.</p>
      <button onClick={() => onNavigate('dashboard')} className="btn-primary">
        Volver al Dashboard
      </button>
    </div>
  );
}

export default function Layout({ user, currentPage, onNavigate, onLogout, children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);

  const unreadCount = alerts.filter(a => !a.read).length;

  const accessibleItems = visibleNavItems(user.role);

  const markAsRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const severityColor = (severity: Alert['severity']) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'error': return 'bg-red-50 text-red-700 border-red-100';
      case 'warning': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'info': return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  const roleLabel = {
    admin: 'Administrador',
    aduanero: 'Funcionario Aduanero',
    pdi: 'Control Migratorio',
    sag: 'Inspector SAG',
    supervisor: 'Supervisor',
  }[user.role];

  const pageLabel = accessibleItems.find(n => n.page === currentPage)?.label ?? 'Dashboard';

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-gray-900 to-gray-950 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Logo */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-oea-gold to-amber-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg tracking-tight">SIGA</h1>
              <p className="text-gray-500 text-[10px] uppercase tracking-widest">Gestión Aduanera</p>
            </div>
          </div>
        </div>

        {/* Navigation - only accessible modules */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {accessibleItems.map(({ page, label, icon: Icon }) => (
            <button
              key={page}
              onClick={() => { onNavigate(page); setSidebarOpen(false); }}
              className={`w-full ${currentPage === page ? 'sidebar-item-active' : 'sidebar-item-inactive'}`}
            >
              <Icon className="w-[18px] h-[18px]" />
              <span>{label}</span>
            </button>
          ))}

          {/* Unavailable modules (locked) */}
          {navItems.filter(item => !roleAccess[user.role].includes(item.page)).length > 0 && (
            <>
              <div className="px-3 pt-4 pb-2">
                <p className="text-[10px] uppercase tracking-widest text-gray-600 font-semibold">Sin acceso</p>
              </div>
              {navItems.filter(item => !roleAccess[user.role].includes(item.page)).map(({ page, label, icon: Icon }) => (
                <div
                  key={page}
                  className="sidebar-item text-gray-700 cursor-not-allowed opacity-40"
                  title={`Requiere permisos adicionales para acceder a ${label}`}
                >
                  <Icon className="w-[18px] h-[18px]" />
                  <span>{label}</span>
                  <Lock className="w-3 h-3 ml-auto" />
                </div>
              ))}
            </>
          )}
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-800 flex items-center justify-center text-white text-xs font-bold">
              {user.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium truncate">{user.name}</p>
              <p className="text-gray-500 text-xs">{roleLabel}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-4 lg:px-6 h-16 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div>
              <h2 className="text-lg font-bold text-gray-900">{pageLabel}</h2>
              {!hasAccess(user.role, currentPage) && (
                <span className="text-xs text-red-600 font-medium">Acceso restringido</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
                className="relative p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                  <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 fade-in overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="text-sm font-semibold text-gray-900">Notificaciones</h3>
                      <span className="text-xs text-blue-700 font-medium">{unreadCount} nuevas</span>
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {alerts.slice(0, 5).map(alert => (
                        <div
                          key={alert.id}
                          onClick={() => markAsRead(alert.id)}
                          className={`px-4 py-3 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition-colors ${!alert.read ? 'bg-blue-50/30' : ''}`}
                        >
                          <div className="flex items-start gap-2">
                            {!alert.read && <div className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 shrink-0" />}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">{alert.title}</p>
                              <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{alert.message}</p>
                              <span className={`inline-block mt-1.5 text-[10px] px-1.5 py-0.5 rounded font-medium border ${severityColor(alert.severity)}`}>
                                {alert.severity.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center text-white text-xs font-bold">
                  {user.avatar}
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
              </button>

              {showUserMenu && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
                  <div className="absolute right-0 top-12 w-56 bg-white rounded-xl shadow-xl border border-gray-200 z-50 fade-in overflow-hidden py-1">
                    <div className="px-4 py-3 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{roleLabel}</p>
                    </div>
                    <button
                      onClick={onLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-700 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Cerrar Sesión
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto">
          <div className="fade-in">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
