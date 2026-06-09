import { useState } from 'react';
import { Shield, Eye, EyeOff, ChevronRight } from 'lucide-react';
import type { User, UserRole } from '../types';
import { mockUsers } from '../data/mockData';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const roleLabels: Record<UserRole, string> = {
  admin: 'Administrador',
  aduanero: 'Funcionario Aduanero',
  pdi: 'Control Migratorio (PDI)',
  sag: 'Inspector SAG',
  supervisor: 'Supervisor',
};

const roleDescriptions: Record<UserRole, string> = {
  admin: 'Acceso completo al sistema',
  aduanero: 'Gestión de admisión vehicular',
  pdi: 'Control migratorio de personas',
  sag: 'Inspección agropecuaria y sanitaria',
  supervisor: 'Supervisión y reportes operativos',
};

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = () => {
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      const user = mockUsers.find(u => u.role === selectedRole);
      if (user && password) {
        onLogin(user);
      } else if (!password) {
        setError('Ingrese la contraseña para continuar');
      } else {
        setError('Credenciales inválidas');
      }
      setIsLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-[45%] bg-gradient-to-br from-blue-900 via-blue-800 to-blue-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 border border-white/20 rounded-full" />
          <div className="absolute bottom-40 right-10 w-96 h-96 border border-white/10 rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 border border-white/15 rounded-full" />
        </div>

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm border border-white/20">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-white/80 text-sm font-medium tracking-widest uppercase">OEA</span>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-5xl font-bold text-white leading-tight mb-4">
                SIGA
              </h1>
              <p className="text-xl text-blue-200 font-light leading-relaxed">
                Sistema Integrado de<br />Gestión Aduanera
              </p>
            </div>

            <div className="w-16 h-1 bg-gradient-to-r from-oea-gold to-amber-400 rounded-full" />

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-oea-gold mt-2 shrink-0" />
                <p className="text-blue-200 text-sm leading-relaxed">
                  Control integrado de fronteras para la admisión y seguimiento de vehículos de carga
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-oea-gold mt-2 shrink-0" />
                <p className="text-blue-200 text-sm leading-relaxed">
                  Análisis de riesgo con inteligencia artificial para detección de anomalías
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-oea-gold mt-2 shrink-0" />
                <p className="text-blue-200 text-sm leading-relaxed">
                  Coordinación entre Aduana, PDI y SAG en un solo plataforma
                </p>
              </div>
            </div>
          </div>

          <p className="text-white/40 text-xs">
            v2.0 — Organización de Estados Americanos
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-md fade-in">
          {/* Mobile branding */}
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">SIGA</h1>
              <p className="text-xs text-gray-500">Sistema Integrado de Gestión Aduanera</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Iniciar Sesión</h2>
            <p className="text-gray-500 text-sm">Seleccione su rol e ingrese sus credenciales</p>
          </div>

          {/* Role Selection */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">Rol de Usuario</label>
            <div className="grid grid-cols-1 gap-2">
              {(Object.keys(roleLabels) as UserRole[]).map((role) => (
                <button
                  key={role}
                  onClick={() => { setSelectedRole(role); setError(''); }}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg border-2 transition-all duration-200 text-left ${
                    selectedRole === role
                      ? 'border-blue-800 bg-blue-50 shadow-sm'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div>
                    <p className={`text-sm font-semibold ${selectedRole === role ? 'text-blue-900' : 'text-gray-700'}`}>
                      {roleLabels[role]}
                    </p>
                    <p className={`text-xs mt-0.5 ${selectedRole === role ? 'text-blue-600' : 'text-gray-400'}`}>
                      {roleDescriptions[role]}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-colors ${selectedRole === role ? 'text-blue-800' : 'text-gray-300'}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Password Field */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Contraseña</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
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
            <div className="mb-4 px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm fade-in">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-base disabled:opacity-60"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>Ingresar al Sistema</>
            )}
          </button>

          <p className="mt-6 text-center text-xs text-gray-400">
            Prototipo funcional — Cualquier contraseña permite el acceso
          </p>
        </div>
      </div>
    </div>
  );
}
