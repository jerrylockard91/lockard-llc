import { Home, Loader2, Search, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { RightPanelProps } from './types';

export function HousingScreen({ 
  panelResults, 
  panelStatus, 
  isSearchingPanel, 
  runPanelSearch 
}: Pick<RightPanelProps, 'panelResults' | 'panelStatus' | 'isSearchingPanel' | 'runPanelSearch'>) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="mb-6">
        <div className="flex items-center justify-between items-start">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 rounded-lg bg-teal-50 text-teal-600">
                <Home className="h-4 w-4" />
              </span>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Housing</h3>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Find safe housing and relocation support.</p>
          </div>
          <button 
            type="button" 
            onClick={() => void runPanelSearch('housing')} 
            disabled={isSearchingPanel} 
            className="group flex items-center justify-center h-12 w-12 rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20 hover:bg-teal-700 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isSearchingPanel ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5 transition-transform group-hover:scale-110" />}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-5 pr-1 pb-4 no-scrollbar">
        {panelStatus.housing && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-teal-50/50 border border-teal-100 rounded-[1.25rem] px-4 py-3 text-xs font-semibold text-teal-700 flex items-center gap-2"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {panelStatus.housing}
          </motion.div>
        )}

        {panelResults.housing.length === 0 && !isSearchingPanel && (
          <div className="flex flex-col items-center justify-center py-16 text-center px-8 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50/30">
            <div className="h-16 w-16 rounded-[1.5rem] bg-white flex items-center justify-center shadow-sm mb-6 border border-slate-100">
              <Home className="h-8 w-8 text-slate-300" />
            </div>
            <p className="text-base font-bold text-slate-900">No housing results yet</p>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">Run a search to find safe housing, shelters, and relocation resources tailored to your needs.</p>
            <button 
              onClick={() => void runPanelSearch('housing')}
              className="mt-6 px-6 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:border-teal-300 hover:text-teal-700 transition-all shadow-sm"
            >
              Start Search
            </button>
          </div>
        )}

        {panelResults.housing.map((result, idx) => (
          <motion.article 
            key={`housing-${idx}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="group relative overflow-hidden rounded-[2rem] bg-white border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 hover:border-teal-200 hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-4">
               <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-teal-600 bg-teal-50 px-2.5 py-1.5 rounded-lg border border-teal-100/50">{result.category}</span>
               <div className="flex items-center gap-1.5 text-slate-400">
                 <MapPin className="h-3.5 w-3.5" />
                 <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
               </div>
            </div>
            
            <h4 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-tight">{result.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">{result.description}</p>
            
            <div className="mt-5 pt-5 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-teal-50 transition-colors">
                  <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">Provider</p>
                  <p className="text-[11px] font-bold text-slate-700">{result.providerName}</p>
                </div>
              </div>
              <button className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-teal-600 group-hover:text-white transition-all">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
