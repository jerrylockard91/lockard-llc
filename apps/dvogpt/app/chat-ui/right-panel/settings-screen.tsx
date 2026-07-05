import { Settings, Trash2, LogOut, Shield, Database, Bell, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { RightPanelProps } from './types';

export function SettingsScreen({ 
  handleSignOut, 
  handleClearCache 
}: Pick<RightPanelProps, 'handleSignOut' | 'handleClearCache'>) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="p-1.5 rounded-lg bg-slate-100 text-slate-600">
            <Settings className="h-4 w-4" />
          </span>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">Settings</h3>
        </div>
        <p className="text-sm text-slate-500 leading-relaxed">Manage preferences and workspace cache.</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-1 pb-4 no-scrollbar">
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Shield className="h-3.5 w-3.5 text-slate-400" />
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">Privacy & Security</h4>
          </div>
          
          <div className="grid gap-3">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 group hover:border-teal-200 transition-all cursor-default">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Database className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Local Persistence</p>
                  <p className="text-[10px] text-slate-500">Auto-save draft state</p>
                </div>
              </div>
              <div className="h-6 w-11 rounded-full bg-teal-600 relative p-1 transition-all cursor-pointer">
                <div className="h-4 w-4 rounded-full bg-white ml-auto shadow-sm" />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 group hover:border-teal-200 transition-all cursor-default opacity-50">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center">
                  <Bell className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Notifications</p>
                  <p className="text-[10px] text-slate-500">Resource alerts</p>
                </div>
              </div>
              <div className="h-6 w-11 rounded-full bg-slate-200 relative p-1 transition-all">
                <div className="h-4 w-4 rounded-full bg-white shadow-sm" />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 group hover:border-teal-200 transition-all cursor-default opacity-50">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center">
                  <Moon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">Dark Mode</p>
                  <p className="text-[10px] text-slate-500">Coming soon</p>
                </div>
              </div>
              <div className="h-6 w-11 rounded-full bg-slate-200 relative p-1 transition-all">
                <div className="h-4 w-4 rounded-full bg-white shadow-sm" />
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <Trash2 className="h-3.5 w-3.5 text-slate-400" />
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">Data Management</h4>
          </div>
          
          <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100 border-dashed">
            <h5 className="text-xs font-bold text-slate-900 mb-2">Clear Local Storage</h5>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-4">This will clear your local resource search cache. Your profile changes will remain unless you sign out.</p>
            <button 
              type="button" 
              onClick={handleClearCache} 
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-rose-600 hover:border-rose-200 hover:bg-rose-50 transition-all shadow-sm"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Cache
            </button>
          </div>
        </section>
      </div>

      <div className="pt-6 mt-auto border-t border-slate-100">
        <button 
          type="button" 
          onClick={handleSignOut} 
          className="w-full flex items-center justify-center gap-3 h-14 rounded-[1.5rem] bg-white border border-slate-200 text-slate-900 text-sm font-bold hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 transition-all shadow-sm active:scale-[0.98]"
        >
          <LogOut className="h-5 w-5" />
          Sign Out of Workspace
        </button>
        <p className="mt-4 text-[10px] text-center text-slate-400 font-medium px-6 leading-relaxed uppercase tracking-widest">
          Version 1.2.0 • Secure Session
        </p>
      </div>
    </motion.div>
  );
}
