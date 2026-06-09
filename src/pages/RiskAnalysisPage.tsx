import { useState } from 'react';
import { Brain, AlertTriangle, Shield, TrendingUp, Search, Eye, X, Zap, BarChart3 } from 'lucide-react';
import type { RiskAnalysis, RiskLevel } from '../types';
import { mockRiskAnalyses, mockVehicles } from '../data/mockData';

export default function RiskAnalysisPage() {
  const [analyses, setAnalyses] = useState<RiskAnalysis[]>(mockRiskAnalyses);
  const [search, setSearch] = useState('');
  const [filterRisk, setFilterRisk] = useState<RiskLevel | 'all'>('all');
  const [selectedAnalysis, setSelectedAnalysis] = useState<RiskAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisVehicleId, setAnalysisVehicleId] = useState('');

  const filtered = analyses.filter(a => {
    const vehicle = mockVehicles.find(v => v.id === a.vehicleId);
    const matchSearch = search === '' ||
      a.vehicleId.toLowerCase().includes(search.toLowerCase()) ||
      (vehicle?.plate.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (vehicle?.driverName.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchRisk = filterRisk === 'all' || a.riskLevel === filterRisk;
    return matchSearch && matchRisk;
  });

  const riskBadge = (risk: RiskLevel) => {
    const map: Record<RiskLevel, string> = {
      bajo: 'badge-success', medio: 'badge-warning', alto: 'badge-danger', critico: 'badge-critical',
    };
    const labels: Record<RiskLevel, string> = { bajo: 'Bajo', medio: 'Medio', alto: 'Alto', critico: 'Crítico' };
    return <span className={map[risk]}>{labels[risk]}</span>;
  };

  const riskColor = (risk: RiskLevel) => {
    const map: Record<RiskLevel, string> = {
      bajo: 'text-emerald-600', medio: 'text-amber-600', alto: 'text-red-600', critico: 'text-red-800',
    };
    return map[risk];
  };

  const scoreColor = (score: number) => {
    if (score >= 80) return 'text-red-700';
    if (score >= 60) return 'text-amber-600';
    if (score >= 30) return 'text-amber-500';
    return 'text-emerald-600';
  };

  const scoreBarColor = (score: number) => {
    if (score >= 80) return 'bg-red-600';
    if (score >= 60) return 'bg-amber-500';
    if (score >= 30) return 'bg-amber-400';
    return 'bg-emerald-500';
  };

  const getVehiclePlate = (vehicleId: string) => {
    const v = mockVehicles.find(v => v.id === vehicleId);
    return v ? v.plate : vehicleId;
  };

  const handleNewAnalysis = () => {
    if (!analysisVehicleId) return;
    setIsAnalyzing(true);

    setTimeout(() => {
      const vehicle = mockVehicles.find(v => v.id === analysisVehicleId);
      const randomScore = Math.floor(Math.random() * 100);
      const riskLevel: RiskLevel = randomScore >= 80 ? 'critico' : randomScore >= 60 ? 'alto' : randomScore >= 30 ? 'medio' : 'bajo';

      const newAnalysis: RiskAnalysis = {
        id: `R-${String(analyses.length + 1).padStart(3, '0')}`,
        vehicleId: analysisVehicleId,
        riskLevel,
        factors: [
          { category: 'Documental', description: vehicle?.companyId ? 'Operador registrado' : 'Sin registro empresarial', weight: 30, value: vehicle?.companyId ? 20 : 55 },
          { category: 'Carga', description: vehicle?.cargo || 'Carga estándar', weight: 35, value: randomScore * 0.8 },
          { category: 'Historial', description: 'Sin antecedentes previos', weight: 20, value: 10 },
          { category: 'Ruta', description: 'Ruta estándar', weight: 15, value: 15 },
        ],
        aiScore: randomScore,
        aiRecommendation: riskLevel === 'critico'
          ? 'RECHAZAR - Se detectaron indicadores de alto riesgo. Se requiere inspección exhaustiva.'
          : riskLevel === 'alto'
          ? 'REVISAR - Se detectaron indicadores de riesgo. Se requiere verificación adicional.'
          : riskLevel === 'medio'
          ? 'APROBAR CON REVISION - Riesgo moderado detectado. Se recomienda revisión estándar.'
          : 'APROBAR - Riesgo mínimo detectado. Vía verde recomendada.',
        analysisDate: new Date().toISOString().split('T')[0],
        analyzedBy: 'Sistema IA SIGA',
      };

      setAnalyses(prev => [newAnalysis, ...prev]);
      setIsAnalyzing(false);
      setAnalysisVehicleId('');
    }, 2500);
  };

  const criticalCount = analyses.filter(a => a.riskLevel === 'critico').length;
  const highCount = analyses.filter(a => a.riskLevel === 'alto').length;
  const avgScore = Math.round(analyses.reduce((sum, a) => sum + a.aiScore, 0) / analyses.length);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900">Análisis de Riesgo con IA</h3>
          <p className="text-sm text-gray-500">Sistema de inteligencia artificial para evaluación de riesgo aduanero</p>
        </div>
      </div>

      {/* AI Analysis Panel */}
      <div className="card p-5 border-0 text-white" style={{ background: 'linear-gradient(135deg, #013171 0%, #001f4d 100%)' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#C22A22' }}>
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div>
            <h4 className="font-semibold">Motor de Análisis IA</h4>
            <p className="text-gray-400 text-xs">Análisis predictivo basado en múltiples factores de riesgo</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={analysisVehicleId}
            onChange={e => setAnalysisVehicleId(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
          >
            <option value="" className="text-gray-900">Seleccionar vehículo para análisis...</option>
            {mockVehicles.filter(v => !analyses.find(a => a.vehicleId === v.id)).map(v => (
              <option key={v.id} value={v.id} className="text-gray-900">{v.plate} — {v.driverName}</option>
            ))}
          </select>
          <button
            onClick={handleNewAnalysis}
            disabled={isAnalyzing || !analysisVehicleId}
            className="px-6 py-2 rounded-lg text-white font-semibold text-sm flex items-center gap-2 transition-all disabled:opacity-50 hover:opacity-90" style={{ background: '#C22A22' }}
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-gray-900/30 border-t-gray-900 rounded-full animate-spin" />
                Analizando...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" /> Ejecutar Análisis
              </>
            )}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{criticalCount}</p>
            <p className="text-xs text-gray-500">Críticos</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
            <Shield className="w-5 h-5 text-amber-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{highCount}</p>
            <p className="text-xs text-gray-500">Alto Riesgo</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
            <BarChart3 className="w-5 h-5" style={{ color: '#013171' }} />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{avgScore}</p>
            <p className="text-xs text-gray-500">Score Promedio</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-green-700" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{analyses.length}</p>
            <p className="text-xs text-gray-500">Total Análisis</p>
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
          <select value={filterRisk} onChange={e => setFilterRisk(e.target.value as RiskLevel | 'all')} className="select-field w-auto">
            <option value="all">Todo riesgo</option>
            <option value="bajo">Bajo</option>
            <option value="medio">Medio</option>
            <option value="alto">Alto</option>
            <option value="critico">Crítico</option>
          </select>
        </div>
      </div>

      {/* Analysis Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(a => (
          <div key={a.id} className="card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="font-semibold text-gray-900">{getVehiclePlate(a.vehicleId)}</p>
                <p className="text-xs text-gray-500">{a.analysisDate} — {a.analyzedBy}</p>
              </div>
              {riskBadge(a.riskLevel)}
            </div>

            {/* Score Gauge */}
            <div className="mb-4">
              <div className="flex items-end justify-between mb-1">
                <span className="text-xs text-gray-500">Score IA</span>
                <span className={`text-2xl font-bold ${scoreColor(a.aiScore)}`}>{a.aiScore}</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${scoreBarColor(a.aiScore)} transition-all duration-500`}
                  style={{ width: `${a.aiScore}%` }}
                />
              </div>
            </div>

            {/* Factor Summary */}
            <div className="space-y-1.5 mb-3">
              {a.factors.slice(0, 3).map((f, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">{f.category}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${scoreBarColor(f.value)} transition-all`}
                        style={{ width: `${f.value}%` }}
                      />
                    </div>
                    <span className={`${scoreColor(f.value)} font-medium w-6 text-right`}>{f.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-500 line-clamp-2 mb-3">{a.aiRecommendation}</p>

            <button onClick={() => setSelectedAnalysis(a)} className="btn-secondary text-xs py-1.5 px-3 w-full">
              <Eye className="w-3 h-3 inline mr-1" /> Ver Análisis Completo
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 card p-12 text-center text-gray-400 text-sm">No se encontraron análisis</div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedAnalysis && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedAnalysis(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Análisis de Riesgo Completo</h3>
                <p className="text-sm text-gray-500">{selectedAnalysis.id} — {getVehiclePlate(selectedAnalysis.vehicleId)}</p>
              </div>
              <button onClick={() => setSelectedAnalysis(null)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              {/* Score Display */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Nivel de Riesgo</p>
                  <p className={`text-3xl font-bold ${riskColor(selectedAnalysis.riskLevel)}`}>
                    {selectedAnalysis.riskLevel.toUpperCase()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Score IA</p>
                  <p className={`text-4xl font-bold ${scoreColor(selectedAnalysis.aiScore)}`}>{selectedAnalysis.aiScore}</p>
                </div>
              </div>

              {/* Factors */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">Factores de Análisis</h4>
                <div className="space-y-3">
                  {selectedAnalysis.factors.map((f, i) => (
                    <div key={i} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{f.category}</p>
                          <p className="text-xs text-gray-500">{f.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-400">Peso: {f.weight}%</span>
                          <span className={`text-lg font-bold ${scoreColor(f.value)}`}>{f.value}</span>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${scoreBarColor(f.value)} transition-all duration-700`}
                          style={{ width: `${f.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Recommendation */}
              <div className={`rounded-lg p-4 border-2 ${
                selectedAnalysis.riskLevel === 'critico' ? 'bg-red-50 border-red-200' :
                selectedAnalysis.riskLevel === 'alto' ? 'bg-amber-50 border-amber-200' :
                selectedAnalysis.riskLevel === 'medio' ? 'bg-yellow-50 border-yellow-200' :
                'bg-emerald-50 border-emerald-200'
              }`}>
                <div className="flex items-start gap-2">
                  <Brain className={`w-5 h-5 shrink-0 mt-0.5 ${riskColor(selectedAnalysis.riskLevel)}`} />
                  <div>
                    <p className="text-sm font-semibold text-gray-900 mb-1">Recomendación IA</p>
                    <p className="text-sm text-gray-700">{selectedAnalysis.aiRecommendation}</p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-400">
                Fecha: {selectedAnalysis.analysisDate} | Analizado por: {selectedAnalysis.analyzedBy}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
