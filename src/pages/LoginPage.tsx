import { useState } from 'react';
import { Eye, EyeOff, ChevronRight, User, Lock, Users } from 'lucide-react';
import type { User as UserType, UserRole } from '../types';
import OEALogo, { AduanasChileLogo } from '../components/AduanasLogo';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const roleLabels: Record<UserRole, string> = {
  admin: 'Administrador',
  aduanero: 'Funcionario Aduanero',
  pdi: 'Control Migratorio (PDI)',
  sag: 'Inspector SAG',
  supervisor: 'Supervisor',
};

const roleDescriptions: Record<UserRole, string> = {
  admin: 'Acceso completo a todos los módulos',
  aduanero: 'Admisión vehicular, riesgo y permanencia',
  pdi: 'Control migratorio y análisis de riesgo',
  sag: 'Declaraciones SAG e inspecciones',
  supervisor: 'Reportes, permanencia y supervisión general',
};

const roleModules: Record<UserRole, string[]> = {
  admin: ['Dashboard', 'Admisión Vehículos', 'Control Migratorio', 'Declaración SAG', 'Análisis de Riesgo', 'Permanencia', 'Reportes', 'Centro de Ayuda'],
  aduanero: ['Dashboard', 'Admisión Vehículos', 'Análisis de Riesgo', 'Permanencia', 'Centro de Ayuda'],
  pdi: ['Dashboard', 'Control Migratorio', 'Análisis de Riesgo', 'Centro de Ayuda'],
  sag: ['Dashboard', 'Declaración SAG', 'Permanencia', 'Centro de Ayuda'],
  supervisor: ['Dashboard', 'Reportes', 'Permanencia', 'Centro de Ayuda'],
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [name, setName] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    if (!name.trim()) { setError('Ingrese su nombre para continuar'); return; }
    if (!password.trim()) { setError('Ingrese la contraseña para continuar'); return; }
    setIsLoading(true);
    setTimeout(() => {
      const initials = name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
      onLogin({ id: `user-${Date.now()}`, name: name.trim(), role: selectedRole, avatar: initials });
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel — Identidad Aduanas Chile */}
      <div className="hidden lg:flex lg:w-[44%] relative overflow-hidden flex-col"
        style={{ background: 'linear-gradient(160deg, #013171 0%, #001f4d 60%, #001535 100%)' }}>

        {/* Franja bandera chilena top */}
        <div className="absolute top-0 left-0 right-0 h-2 flex">
          <div className="flex-1" style={{ background: '#013171' }} />
          <div className="flex-1" style={{ background: '#C22A22' }} />
        </div>

        {/* Patron de puntos decorativo (fondo) */}
        <div className="absolute inset-0 opacity-5" aria-hidden="true">
          {Array.from({ length: 12 }).map((_, row) =>
            Array.from({ length: 8 }).map((_, col) => (
              <div
                key={`${row}-${col}`}
                className="absolute w-2 h-2 rounded-full bg-white"
                style={{ top: row * 56 + 20, left: col * 60 + 20 }}
              />
            ))
          )}
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 pt-14 h-full">
          {/* Top — Logo Aduanas Chile */}
          <div>
            <AduanasChileLogo dark className="mb-8" />
            <div className="w-12 h-0.5 rounded-full" style={{ background: '#C22A22' }} />
          </div>

          {/* Center — OEA Brand */}
          <div className="space-y-8">
            <OEALogo variant="full" dark />

            <div className="space-y-3 pt-4">
              {[
                'Control integrado de fronteras para la admisión y seguimiento de vehículos de carga internacional.',
                'Análisis de riesgo con inteligencia artificial para detección de anomalías aduaneras.',
                'Coordinación entre Aduana, PDI y SAG en una sola plataforma unificada.',
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: '#C22A22' }} />
                  <p className="text-sm leading-relaxed" style={{ color: '#a8c4e8' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom */}
          <div className="space-y-3">
            {/* Franja bandera chilena bottom */}
            <div className="flex h-1.5 rounded-full overflow-hidden w-24">
              <div className="flex-1" style={{ background: '#013171' }} />
              <div className="flex-1" style={{ background: '#C22A22' }} />
            </div>
            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              Servicio Nacional de Aduanas de Chile · SIGA v2.0
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel — Formulario de Acceso */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6 py-8">
        <div className="w-full max-w-[440px] fade-in">

          {/* Mobile branding */}
          <div className="lg:hidden flex items-center justify-between mb-8">
            <AduanasChileLogo />
            <div className="flex h-1 rounded-full overflow-hidden w-16">
              <div className="flex-1" style={{ background: '#013171' }} />
              <div className="flex-1" style={{ background: '#C22A22' }} />
            </div>
          </div>

          {/* Heading */}
          <div className="mb-7">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-6 rounded-full" style={{ background: '#C22A22' }} />
              <h2 className="text-2xl font-extrabold text-gray-900">Iniciar Sesión</h2>
            </div>
            <p className="text-sm text-gray-500 pl-3">Sistema Integrado de Gestión Aduanera — SIGA</p>
          </div>

          {/* Nombre */}
          <div className="mb-4">
            <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-1.5">
              <User className="w-3.5 h-3.5" style={{ color: '#013171' }} /> Nombre Completo
            </label>
            <input
              type="text"
              value={name}
              onChange={e => { setName(e.target.value); setError(''); }}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              placeholder="Ingrese su nombre completo"
              className="input-field"
            />
          </div>

          {/* Rol */}
          <div className="mb-4">
            <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-2">
              <Users className="w-3.5 h-3.5" style={{ color: '#013171' }} /> Rol de Usuario
            </label>
            <div className="space-y-1.5">
              {(Object.keys(roleLabels) as UserRole[]).map(role => (
                <button
                  key={role}
                  onClick={() => { setSelectedRole(role); setError(''); }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg border-2 transition-all duration-200 text-left ${
                    selectedRole === role
                      ? 'shadow-sm'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                  style={selectedRole === role ? {
                    borderColor: '#013171',
                    background: 'rgba(1,49,113,0.04)',
                  } : {}}
                >
                  <div>
                    <p className="text-sm font-semibold" style={{ color: selectedRole === role ? '#013171' : '#374151' }}>
                      {roleLabels[role]}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: selectedRole === role ? '#4a6fa8' : '#9ca3af' }}>
                      {roleDescriptions[role]}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4" style={{ color: selectedRole === role ? '#013171' : '#d1d5db' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Módulos accesibles */}
          <div className="mb-4 px-4 py-3 rounded-lg border" style={{ background: 'rgba(1,49,113,0.03)', borderColor: 'rgba(1,49,113,0.12)' }}>
            <p className="text-[11px] font-semibold mb-2" style={{ color: '#013171' }}>
              Módulos accesibles con este rol:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {roleModules[selectedRole].map(mod => (
                <span key={mod} className="px-2 py-0.5 rounded-full text-[11px] font-medium"
                  style={{ background: 'rgba(1,49,113,0.1)', color: '#013171' }}>
                  {mod}
                </span>
              ))}
            </div>
          </div>

          {/* Contraseña */}
          <div className="mb-5">
            <label className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 mb-1.5">
              <Lock className="w-3.5 h-3.5" style={{ color: '#013171' }} /> Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                placeholder="Ingrese su contraseña"
                className="input-field pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 px-3 py-2 rounded-lg text-sm fade-in"
              style={{ background: 'rgba(194,42,34,0.06)', border: '1px solid rgba(194,42,34,0.25)', color: '#C22A22' }}>
              {error}
            </div>
          )}

          {/* Botón */}
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-base font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98] disabled:opacity-60"
            style={{ background: 'linear-gradient(135deg, #013171 0%, #012a5e 100%)' }}
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              'Ingresar al Sistema'
            )}
          </button>

          {/* Divider con banderas */}
          <div className="flex items-center gap-3 mt-6">
            <div className="flex-1 h-px bg-gray-200" />
            <div className="flex gap-1">
              <div className="w-4 h-3 rounded-sm" style={{ background: '#013171' }} />
              <div className="w-4 h-3 rounded-sm" style={{ background: '#C22A22' }} />
            </div>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <p className="mt-3 text-center text-xs text-gray-400">
            Prototipo funcional — Cualquier contraseña permite el acceso
          </p>
        </div>
      </div>
    </div>
  );
}
