import { 
  Home, 
  PawPrint, 
  UtensilsCrossed, 
  Search, 
  User, 
  Settings, 
  PanelRight, 
  X,
  ChevronRight,
  LayoutGrid,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { RightPanelProps, RightTab } from './types';
import { HousingScreen } from './housing-screen';
import { PetPassScreen } from './petpass-screen';
import { FoodScreen } from './food-screen';
import { ResourcesScreen } from './resources-screen';
import { ProfileScreen } from './profile-screen';
import { SettingsScreen } from './settings-screen';
import { MenuScreen } from './menu-screen';

const tabs: { key: RightTab; label: string; icon: any; color: string }[] = [
  { key: 'housing', label: 'Housing', icon: Home, color: 'text-teal-600' },
  { key: 'petpass', label: 'PetPass', icon: PawPrint, color: 'text-blue-600' },
  { key: 'food', label: 'Food', icon: UtensilsCrossed, color: 'text-orange-600' },
  { key: 'resources', label: 'Resources', icon: Search, color: 'text-purple-600' },
  { key: 'profile', label: 'Profile', icon: User, color: 'text-indigo-600' },
  { key: 'settings', label: 'Settings', icon: Settings, color: 'text-slate-600' },
];

export function RightPanel(props: RightPanelProps) {
  const { 
    activeTab, 
    setActiveTab, 
    isOpen, 
    setIsOpen 
  } = props;

  return (
    <aside 
      className={[
        'panel-shell fixed inset-y-4 right-4 z-30 flex flex-col overflow-hidden rounded-[2.5rem] transition-all duration-500 ease-in-out',
        isOpen 
          ? 'workspace-panel w-[420px] translate-x-0 opacity-100 bg-white/95 backdrop-blur-xl border border-white/20 shadow-2xl' 
          : 'translate-x-[115%] opacity-0 lg:w-[80px] lg:translate-x-0 lg:opacity-100 bg-transparent border-transparent shadow-none'
      ].join(' ')}
    >
      {/* Header / Nav Control */}
      <div className={['flex items-center justify-between p-6 pb-2', !isOpen && 'justify-center'].join(' ')}>
        <div className="flex items-center gap-3">
          <button 
            type="button" 
            onClick={() => setIsOpen(!isOpen)} 
            className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white text-slate-500 shadow-sm transition-all hover:border-teal-300 hover:text-teal-700 hover:shadow-md"
            aria-label={isOpen ? 'Collapse panel' : 'Expand panel'}
          >
            {isOpen ? <ChevronRight className="h-5 w-5 group-hover:translate-x-0.5 transition-transform" /> : <PanelRight className="h-5 w-5" />}
          </button>

          {isOpen && activeTab !== 'menu' && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              type="button"
              onClick={() => setActiveTab('menu')}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-teal-100 bg-teal-50 text-teal-600 shadow-sm transition-all hover:bg-teal-100 hover:text-teal-700"
              aria-label="Back to directory"
            >
              <LayoutGrid className="h-5 w-5" />
            </motion.button>
          )}
        </div>
        
        {isOpen && (
           <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-100">
             <div className="h-2 w-2 rounded-full bg-teal-500 animate-pulse" />
             <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">Live Workspace</span>
           </div>
        )}

        {isOpen && (
          <button 
            type="button" 
            onClick={() => setIsOpen(false)} 
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-100 bg-white text-slate-500 transition hover:border-rose-300 hover:text-rose-600 lg:hidden shadow-sm"
            aria-label="Close panel"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {!isOpen ? (
        /* Collapsed Sidebar - Icon Rail */
        <div className="flex flex-1 flex-col items-center gap-4 pt-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setActiveTab(tab.key);
                setIsOpen(true);
              }}
              className={[
                'group relative flex h-11 w-11 items-center justify-center rounded-2xl transition-all',
                activeTab === tab.key 
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30 ring-2 ring-teal-600 ring-offset-2' 
                  : 'bg-white border border-slate-100 text-slate-400 hover:border-teal-300 hover:text-teal-600 hover:shadow-md'
              ].join(' ')}
              aria-label={tab.label}
            >
              <tab.icon className="h-5 w-5" />
              <div className="absolute right-full mr-4 hidden group-hover:block z-50">
                <div className="whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-xl">
                  {tab.label}
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        /* Expanded Panel */
        <>
          {/* Screen Content */}
          <div className="flex-1 px-8 pb-8 overflow-hidden pt-4">
             <AnimatePresence mode="wait">
               {activeTab === 'menu' && <MenuScreen key="menu" {...props} />}
               {activeTab === 'housing' && <HousingScreen key="housing" {...props} />}
               {activeTab === 'petpass' && <PetPassScreen key="petpass" {...props} />}
               {activeTab === 'food' && <FoodScreen key="food" {...props} />}
               {activeTab === 'resources' && <ResourcesScreen key="resources" {...props} />}
               {activeTab === 'profile' && <ProfileScreen key="profile" {...props} />}
               {activeTab === 'settings' && <SettingsScreen key="settings" {...props} />}
             </AnimatePresence>
          </div>
        </>
      )}
    </aside>
  );
}
