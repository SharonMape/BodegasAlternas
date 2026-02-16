
import React from 'react';
import { Check, X, Building2 } from 'lucide-react';
import { Branch } from '../types';

interface BranchCardProps {
  branch: Branch;
}

export const BranchCard: React.FC<BranchCardProps> = ({ branch }) => {
  const isCompliant = branch.status === 'compliant';

  return (
    <div className="group bg-white rounded-xl border border-slate-200 p-4 mb-3 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col md:flex-row md:items-center gap-4 relative overflow-hidden">
      {/* Indicador lateral sutil */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${isCompliant ? 'bg-emerald-500' : 'bg-rose-500'}`} />

      {/* Info Principal: ID y Nombre */}
      <div className="flex items-center gap-4 md:w-1/3">
        <div className={`hidden sm:flex p-2 rounded-lg shrink-0 ${isCompliant ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
          <Building2 size={20} />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 whitespace-nowrap">{branch.id} -</span>
            <h3 className="font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors uppercase">{branch.name}</h3>
          </div>
          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md inline-block mt-1 ${isCompliant ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
            {isCompliant ? 'Cumplido' : 'Pendiente'}
          </span>
        </div>
      </div>

      {/* Progreso Visual */}
      <div className="flex-1 flex items-center gap-4">
        <div className="flex-1">
          <div className="flex justify-between mb-1 items-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Avance de Conteo</span>
            <span className="text-xs font-black text-slate-700">{branch.percentage}%</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${isCompliant ? 'bg-emerald-500' : 'bg-rose-500'}`} 
              style={{ width: `${branch.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Seguimiento Semanal */}
      <div className="flex items-center gap-6 md:w-1/4 justify-between md:justify-end">
        <div className="flex gap-2">
          {branch.weeks.map((week, idx) => (
            <div key={idx} className="group/week relative flex flex-col items-center">
              <div className={`
                w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 border
                ${week.completed === true ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm shadow-emerald-100' : 
                  week.completed === false ? 'bg-rose-500 border-rose-500 text-white shadow-sm shadow-rose-100' : 
                  'bg-slate-50 border-slate-200 text-slate-300'}
              `}>
                {week.completed === true && <Check size={14} strokeWidth={3} />}
                {week.completed === false && <X size={14} strokeWidth={3} />}
              </div>
              <span className="text-[8px] font-bold text-slate-400 mt-1 uppercase">{week.label.split(' ')[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
