import { PawPrint, ShieldCheck, Heart, Info, Loader2, Search, ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { RightPanelProps } from './types';

export function PetPassScreen({ 
  profile,
  panelResults, 
  panelStatus, 
  isSearchingPanel, 
  runPanelSearch 
}: Pick<RightPanelProps, 'profile' | 'panelResults' | 'panelStatus' | 'isSearchingPanel' | 'runPanelSearch'>) {
  const { hasPets } = profile;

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
              <span className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                <PawPrint className="h-4 w-4" />
              </span>
              <h3 className="text-xl font-bold text-slate-900 tracking-tight">PetPass</h3>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">Pet safety, boarding, and relocation planning.</p>
          </div>
          <button 
            type="button" 
            onClick={() => void runPanelSearch('resources')} 
            disabled={isSearchingPanel} 
            className="group flex items-center justify-center h-12 w-12 rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isSearchingPanel ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5 transition-transform group-hover:scale-110" />}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-1 pb-4 no-scrollbar">
        <div className={`p-6 rounded-[2rem] border transition-all duration-300 ${hasPets ? 'bg-blue-50/50 border-blue-100 shadow-sm shadow-blue-100/20' : 'bg-slate-50/50 border-slate-100'}`}>
          <div className="flex items-start gap-4">
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center shadow-sm transition-transform ${hasPets ? 'bg-white text-blue-600' : 'bg-white text-slate-400'}`}>
              <PawPrint className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{hasPets ? 'Pets Flagged' : 'No Pets Flagged'}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 italic">
                {hasPets
                  ? 'This profile includes pets. Use this lane for boarding, transport, foster placement, and pet-safe shelter coordination.'
                  : 'No pets are currently flagged on the profile. You can still use this lane later if pet planning becomes relevant.'}
              </p>
            </div>
          </div>
        </div>

        {panelStatus.resources && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50 border border-blue-100 rounded-2xl px-4 py-3 text-xs font-semibold text-blue-700 flex items-center gap-2"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            {panelStatus.resources}
          </motion.div>
        )}

        <div className="space-y-4">
          <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400 px-2">Support Lane</h4>
          
          <div className="grid gap-3">
            {[
              { icon: ShieldCheck, title: 'Safety Planning', desc: 'Secure boarding and foster options.', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: Heart, title: 'Health & Care', desc: 'Vaccine records and medical needs.', color: 'text-rose-500', bg: 'bg-rose-50' },
              { icon: Info, title: 'Relocation', desc: 'Pet-safe transport and supplies.', color: 'text-amber-500', bg: 'bg-amber-50' }
            ].map((item, idx) => (
              <motion.div 
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-[1.5rem] bg-white border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-100 transition-all group cursor-default"
              >
                <div className={`h-11 w-11 rounded-xl ${item.bg} ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
                <ArrowRight className="h-4 w-4 ml-auto text-slate-200 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
              </motion.div>
            ))}
          </div>
        </div>

        {panelResults.resources.length > 0 && (
          <div className="space-y-4 mt-6">
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400 px-2">Local Resources</h4>
            {panelResults.resources.map((result, idx) => (
              <motion.article 
                key={`pet-res-${idx}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="group relative overflow-hidden rounded-[2rem] bg-white border border-slate-100 p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all duration-300 hover:border-blue-200 hover:-translate-y-1"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-blue-600 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100/50">{result.category}</span>
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
                  </div>
                </div>
                
                <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-tight">{result.title}</h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">{result.description}</p>
                
                <div className="mt-5 pt-5 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                      <div className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-400">Provider</p>
                      <p className="text-[11px] font-bold text-slate-700">{result.providerName}</p>
                    </div>
                  </div>
                  <button className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
