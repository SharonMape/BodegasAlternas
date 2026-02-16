
import React, { useState, useMemo } from 'react';
import { Calendar, Layers, Search } from 'lucide-react';
import { Branch } from './types';
import { BranchCard } from './components/BranchCard';

const INITIAL_DATA: Branch[] = [
  { id: '001', name: 'IE IBAGUE', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '003', name: 'IE EUROCIRCUITOS MEDELLIN', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '004', name: 'IE ILUMINACION TOTAL NEIVA', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '005', name: 'IE MANIZALES', percentage: 0, status: 'pending', weeks: [{label: 'SEM 1', completed: false}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '007', name: 'IE IUMIELECTRICOS VILLAVICENCIO', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '008', name: 'IE CALI', percentage: 0, status: 'pending', weeks: [{label: 'SEM 1', completed: false}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '009', name: 'IE ELECTROINDUSTRIAL BUC', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '013', name: 'IE CASA DEL BOMBILLO 3 PEREIRA', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '015', name: 'IE CARTAGENA', percentage: 0, status: 'pending', weeks: [{label: 'SEM 1', completed: false}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: 'C02', name: 'IE NQS BOGOTA', percentage: 0, status: 'pending', weeks: [{label: 'SEM 1', completed: false}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '016', name: 'IE MONTERIA', percentage: 0, status: 'pending', weeks: [{label: 'SEM 1', completed: false}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: 'C01', name: 'IE TAMANA IBAGUE', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
  { id: '017', name: 'IE CUCUTA', percentage: 25, status: 'compliant', weeks: [{label: 'SEM 1', completed: true}, {label: 'SEM 2', completed: null}, {label: 'SEM 3', completed: null}, {label: 'SEM 4', completed: null}] },
];

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'compliant' | 'pending'>('all');

  const filteredBranches = useMemo(() => {
    return INITIAL_DATA.filter(b => {
      const matchesSearch = b.name.toLowerCase().includes(searchTerm.toLowerCase()) || b.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = activeFilter === 'all' || b.status === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, activeFilter]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header Compacto */}
      <header className="px-4 md:px-8 py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-0.5 rounded tracking-widest uppercase">
                Inventarios
              </span>
              <span className="text-slate-400 font-bold text-xs">IE - Internacional de Eléctricos</span>
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Avances de Conteos</h1>
            <div className="flex items-center gap-4 text-slate-500 font-medium">
              <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200 text-xs shadow-sm">
                <Calendar size={14} className="text-blue-500" /> 09 de Febrero, 2026
              </div>
              <div className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200 text-xs shadow-sm">
                <Layers size={14} className="text-amber-500" /> Semana 01
              </div>
            </div>
          </div>

          {/* Barra de Búsqueda y Filtros Integrada */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="Buscar por código o nombre..."
                className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all bg-white shadow-sm text-sm w-full sm:w-72"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex p-1 bg-slate-200/50 rounded-xl self-end sm:self-auto">
              <button 
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeFilter === 'all' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Todas
              </button>
              <button 
                onClick={() => setActiveFilter('compliant')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeFilter === 'compliant' ? 'bg-emerald-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Al día
              </button>
              <button 
                onClick={() => setActiveFilter('pending')}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeFilter === 'pending' ? 'bg-rose-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Pendientes
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-8 mt-2">
        {/* Cabecera de la Lista */}
        <div className="hidden md:flex px-4 mb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <div className="w-1/3">Sucursal / Agencia</div>
          <div className="flex-1">Estado de Progreso</div>
          <div className="w-1/4 text-right">Cumplimiento Semanal</div>
        </div>

        {/* Listado Único en Orden Específico */}
        <div className="space-y-1">
          {filteredBranches.map(branch => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>

        {/* Estado Vacío */}
        {filteredBranches.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
            <Search size={48} className="text-slate-200 mb-4" />
            <p className="text-slate-400 font-bold text-center px-4">No se encontró ninguna sucursal con el término "{searchTerm}"</p>
            <button 
              onClick={() => {setSearchTerm(''); setActiveFilter('all');}} 
              className="mt-4 text-blue-600 font-black text-xs uppercase hover:underline"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-8 py-10 mt-10 border-t border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-widest flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <p>© 2026 Internacional de Eléctricos • Gestión y Auditoría de Inventarios</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-slate-900 transition-colors">Soporte</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Manual de Uso</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Exportar PDF</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
