import { Search, Loader2, ShieldCheck, MapPin, ArrowRight, Library, Globe, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { RightPanelProps } from './types';

export function ResourcesScreen({ 
  panelResults, 
  panelStatus, 
  isSearchingPanel, 
  runPanelSearch,
  resourceQuery,
  setResourceQuery
}: Pick<RightPanelProps, 'panelResults' | 'panelStatus' | 'isSearchingPanel' | 'runPanelSearch' | 'resourceQuery' | 'setResourceQuery'>) {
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
              <span className="p-1.5 rounded-lg bg-purple-50 text-purple-600">
                <Search className="h-4 w-4" />
              </span>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">Resources</h3>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">General support and community resources.</p>
          </div>
          <button 
            type="button" 
            onClick={() => void runPanelSearch('resources')} 
            disabled={isSearchingPanel} 
            className="group flex items-center justify-center h-12 w-12 rounded-2xl bg-purple-600 text-white shadow-lg shadow-purple-600/20 hover:bg-purple-700 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isSearchingPanel ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5 transition-transform group-hover:scale-110" />}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-5 pr-1 pb-4 no-scrollbar">
        <div className="relative group">
          <input 
            value={resourceQuery}
            onChange={(e) => setResourceQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && void runPanelSearch('resources')}
            placeholder="Search custom resources..."
            className="w-full rounded-[1.5rem] border border-slate-200 bg-slate-50/50 px-5 py-4 text-sm text-slate-800 outline-none transition-all focus:border-purple-400 focus:bg-white focus:shadow-lg focus:shadow-purple-100"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
            <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-slate-200 bg-white px-1.5 font-mono text-[10px] font-medium text-slate-400">
              <span className="text-xs">↵</span>
            </kbd>
          </div>
        </div>

        {panelStatus.resources && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-purple-50/50 border border-purple-100 rounded-[1.25rem] px-4 py-3 text-xs font-semibold text-purple-700 flex items-center gap-2"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {panelStatus.resources}
          </motion.div>
        )}

        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Library, label: 'Legal', color: 'text-blue-600', bg: 'bg-blue-50' },
            { icon: Globe, label: 'Web', color: 'text-teal-600', bg: 'bg-teal-50' },
            { icon: Users, label: 'Support', color: 'text-rose-600', bg: 'bg-rose-50' },
          ].map((item) => (
            <button key={item.label} className="p-3 rounded-2xl bg-white border border-slate-100 flex flex-col items-center gap-2 hover:border-purple-200 hover:shadow-sm transition-all group">
              <div className={`h-9 w-9 rounded-xl ${item.bg} ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <item.icon className="h-4 w-4" />
              </div>
              <span className="text-[10px] font-bold text-slate-600">{item.label}</span>
            </button>
          ))}
        </div>

        {panelResults.resources.length === 0 && !isSearchingPanel && (
          <div className="flex flex-col items-center justify-center py-16 text-center px-8 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50/30">
            <div className="h-16 w-16 rounded-[1.5rem] bg-white flex items-center justify-center shadow-sm mb-6 border border-slate-100">
              <Search className="h-8 w-8 text-slate-300" />
            </div>
            <p className="text-base font-bold text-slate-900">No resources found yet</p>
            <p className="text-sm text-slate-500 mt-2 leading-relaxed">Search for legal aid, counseling services, community centers, and more.</p>
          </div>
        )}

        {panelResults.resources.map((result, idx) => (
          <motion.article 
            key={`resource-${idx}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="group relative overflow-hidden rounded-[2rem] bg-white border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 hover:border-purple-200 hover:-translate-y-1"
          >
            <div className="flex justify-between items-start mb-4">
               <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-purple-600 bg-purple-50 px-2.5 py-1.5 rounded-lg border border-purple-100/50">{result.category}</span>
               <div className="flex items-center gap-1.5 text-slate-400">
                 <MapPin className="h-3.5 w-3.5" />
                 <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
               </div>
            </div>
            
            <h4 className="text-base font-bold text-slate-900 group-hover:text-purple-700 transition-colors leading-tight">{result.title}</h4>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">{result.description}</p>
            
            <div className="mt-5 pt-5 border-t border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-purple-50 transition-colors">
                  <div className="h-2 w-2 rounded-full bg-purple-500 animate-pulse" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">Provider</p>
                  <p className="text-[11px] font-bold text-slate-700">{result.providerName}</p>
                </div>
              </div>
              <button className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-purple-600 group-hover:text-white transition-all">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
