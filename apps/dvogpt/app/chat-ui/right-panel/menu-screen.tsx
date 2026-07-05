import { 
  Home, 
  PawPrint, 
  UtensilsCrossed, 
  Search, 
  User, 
  Settings,
  ChevronRight,
  ShieldCheck,
  LayoutGrid
} from 'lucide-react';
import { motion } from 'framer-motion';
import { RightPanelProps, RightTab } from './types';

const menuItems: { key: RightTab; label: string; description: string; icon: any; color: string; bgColor: string; borderColor: string }[] = [
  { 
    key: 'housing', 
    label: 'Housing', 
    description: 'Find safe housing and relocation support.',
    icon: Home, 
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    borderColor: 'border-teal-100'
  },
  { 
    key: 'petpass', 
    label: 'PetPass', 
    description: 'Pet boarding and safe relocation planning.',
    icon: PawPrint, 
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-100'
  },
  { 
    key: 'food', 
    label: 'Food', 
    description: 'SNAP planning and local food support.',
    icon: UtensilsCrossed, 
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-100'
  },
  { 
    key: 'resources', 
    label: 'Resources', 
    description: 'General support and community resources.',
    icon: Search, 
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-100'
  },
  { 
    key: 'profile', 
    label: 'Profile', 
    description: 'Update core details and case context.',
    icon: User, 
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-100'
  },
  { 
    key: 'settings', 
    label: 'Settings', 
    description: 'Manage preferences and workspace cache.',
    icon: Settings, 
    color: 'text-slate-600',
    bgColor: 'bg-slate-50',
    borderColor: 'border-slate-100'
  },
];

export function MenuScreen({ setActiveTab }: Pick<RightPanelProps, 'setActiveTab'>) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col h-full"
    >
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
           <div className="h-8 w-8 rounded-xl bg-teal-600 flex items-center justify-center shadow-lg shadow-teal-600/20">
              <LayoutGrid className="h-4 w-4 text-white" />
           </div>
           <h3 className="text-xl font-bold text-slate-900 tracking-tight">Support Directory</h3>
        </div>
        <p className="text-sm text-slate-500 leading-relaxed">Select a module to find resources and update your survivor profile.</p>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 pb-4">
        <div className="grid gap-4">
          {menuItems.map((item, idx) => (
            <motion.button
              key={item.key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setActiveTab(item.key)}
              className={[
                'group relative flex items-center gap-4 p-4 rounded-[1.75rem] border bg-white text-left transition-all duration-300',
                'hover:shadow-xl hover:shadow-slate-200/50 hover:border-teal-200 hover:-translate-y-1',
                'border-slate-100'
              ].join(' ')}
            >
              <div className={['flex h-12 w-12 items-center justify-center rounded-2xl shadow-sm transition-transform group-hover:scale-110', item.bgColor, item.color].join(' ')}>
                <item.icon className="h-6 w-6" />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-900 group-hover:text-teal-700 transition-colors">{item.label}</p>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{item.description}</p>
              </div>

              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-400 opacity-0 group-hover:opacity-100 transition-all group-hover:bg-teal-50 group-hover:text-teal-600">
                <ChevronRight className="h-4 w-4" />
              </div>

              {/* Decorative accent */}
              <div className={['absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full opacity-0 group-hover:opacity-100 transition-all', item.color.replace('text', 'bg')].join(' ')} />
            </motion.button>
          ))}
        </div>

        <div className="mt-8 p-6 rounded-[2rem] bg-gradient-to-br from-teal-600 to-teal-800 text-white relative overflow-hidden shadow-xl shadow-teal-900/10">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck className="h-5 w-5 text-teal-200" />
              <p className="text-xs font-bold uppercase tracking-widest text-teal-100">Safe Workspace</p>
            </div>
            <p className="text-sm font-medium leading-relaxed">All information is encrypted and stored locally until you choose to save it to our secure backend.</p>
          </div>
          
          {/* Background decorations */}
          <div className="absolute -right-4 -bottom-4 h-24 w-24 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -left-4 -top-4 h-20 w-20 rounded-full bg-teal-400/20 blur-xl" />
        </div>
      </div>
    </motion.div>
  );
}
