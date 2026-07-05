import { ShieldAlert, Loader2, User, Save, MapPin, Languages, MessageSquare, Heart, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { RightPanelProps } from './types';

export function ProfileScreen({ 
  profile, 
  setProfileField, 
  handleProfileSave, 
  isSubmittingProfile, 
  profileStatus 
}: Pick<RightPanelProps, 'profile' | 'setProfileField' | 'handleProfileSave' | 'isSubmittingProfile' | 'profileStatus'>) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full"
    >
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
            <User className="h-4 w-4" />
          </span>
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">Survivor Profile</h3>
        </div>
        <p className="text-sm text-slate-500 leading-relaxed">Core details and case context.</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-8 pr-1 pb-4 no-scrollbar">
        {/* Basic Info Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <User className="h-3.5 w-3.5 text-slate-400" />
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">Basic Information</h4>
          </div>

          <div className="grid gap-4">
            <div className="group relative">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5 ml-1 block">Display Name</label>
              <input 
                value={profile.displayName} 
                onChange={(e) => setProfileField('displayName', e.target.value)} 
                placeholder="Full name or alias" 
                className="w-full rounded-[1.25rem] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-indigo-400 focus:shadow-lg focus:shadow-indigo-50" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="group relative">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5 ml-1 block">City</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 group-focus-within:text-indigo-400 transition-colors" />
                  <input 
                    value={profile.city} 
                    onChange={(e) => setProfileField('city', e.target.value)} 
                    placeholder="City" 
                    className="w-full rounded-[1.25rem] border border-slate-200 bg-white pl-11 pr-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-indigo-400 focus:shadow-lg focus:shadow-indigo-50" 
                  />
                </div>
              </div>
              <div className="group relative">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5 ml-1 block">ZIP Code</label>
                <input 
                  value={profile.zipCode} 
                  onChange={(e) => setProfileField('zipCode', e.target.value)} 
                  placeholder="ZIP" 
                  className="w-full rounded-[1.25rem] border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-indigo-400 focus:shadow-lg focus:shadow-indigo-50" 
                />
              </div>
            </div>

            <div className="group relative">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1.5 ml-1 block">Preferred Language</label>
              <div className="relative">
                <Languages className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-300 group-focus-within:text-indigo-400 transition-colors" />
                <input 
                  value={profile.preferredLanguage} 
                  onChange={(e) => setProfileField('preferredLanguage', e.target.value)} 
                  placeholder="e.g. English, Spanish" 
                  className="w-full rounded-[1.25rem] border border-slate-200 bg-white pl-11 pr-4 py-3 text-sm text-slate-800 outline-none transition-all focus:border-indigo-400 focus:shadow-lg focus:shadow-indigo-50" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* Situation Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <MessageSquare className="h-3.5 w-3.5 text-slate-400" />
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">Situation Summary</h4>
          </div>
          <div className="group relative">
            <textarea 
              value={profile.situationSummary} 
              onChange={(e) => setProfileField('situationSummary', e.target.value)} 
              placeholder="Provide a brief summary of the current situation..." 
              className="w-full min-h-32 rounded-[1.5rem] border border-slate-200 bg-white px-5 py-4 text-sm text-slate-800 outline-none transition-all focus:border-indigo-400 focus:shadow-lg focus:shadow-indigo-50 resize-none leading-relaxed" 
            />
          </div>
        </section>

        {/* Flags Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-2">
            <ShieldAlert className="h-3.5 w-3.5 text-slate-400" />
            <h4 className="text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400">Flags & Needs</h4>
          </div>
          <div className="grid gap-3">
            {[
              { id: 'immediateDanger', label: 'Immediate danger', icon: ShieldAlert, color: 'text-rose-600', bg: 'bg-rose-50', border: 'border-rose-100' },
              { id: 'needsEmergencyHousing', label: 'Needs housing support', icon: Heart, color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-100' },
              { id: 'needsTherapy', label: 'Needs therapy/counseling', icon: null },
              { id: 'needsBenefitsHelp', label: 'Needs food or benefits', icon: null },
              { id: 'hasChildren', label: 'Has children', icon: null },
              { id: 'hasPets', label: 'Has pets needing safety', icon: null },
            ].map((flag) => (
              <label 
                key={flag.id} 
                className={[
                  'flex items-center gap-4 p-4 rounded-[1.25rem] border transition-all duration-300 cursor-pointer group',
                  profile[flag.id as keyof typeof profile] 
                    ? (flag.bg || 'bg-indigo-50/50') + ' ' + (flag.border || 'border-indigo-100') + ' shadow-sm'
                    : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50/50'
                ].join(' ')}
              >
                <div className="relative flex items-center">
                  <input 
                    type="checkbox" 
                    checked={!!profile[flag.id as keyof typeof profile]} 
                    onChange={(e) => setProfileField(flag.id, e.target.checked)}
                    className="peer h-5 w-5 rounded-lg border-slate-300 text-indigo-600 focus:ring-indigo-500 transition-all cursor-pointer opacity-0 absolute inset-0 z-10"
                  />
                  <div className={[
                    'h-5 w-5 rounded-lg border-2 flex items-center justify-center transition-all',
                    profile[flag.id as keyof typeof profile]
                      ? 'bg-indigo-600 border-indigo-600'
                      : 'bg-white border-slate-200 group-hover:border-slate-300'
                  ].join(' ')}>
                    {profile[flag.id as keyof typeof profile] && <ShieldCheck className="h-3.5 w-3.5 text-white" />}
                  </div>
                </div>
                <span className={[
                  'text-sm font-bold transition-colors',
                  profile[flag.id as keyof typeof profile] ? 'text-slate-900' : 'text-slate-600'
                ].join(' ')}>{flag.label}</span>
                {flag.icon && <flag.icon className={`h-4 w-4 ml-auto ${flag.color} ${profile[flag.id as keyof typeof profile] ? 'animate-pulse' : 'opacity-40'}`} />}
              </label>
            ))}
          </div>
        </section>
      </div>

      <div className="pt-6 mt-auto border-t border-slate-100 bg-white/80 backdrop-blur-sm relative z-20">
        <button 
          type="button" 
          onClick={() => void handleProfileSave()} 
          disabled={isSubmittingProfile} 
          className="w-full flex items-center justify-center gap-3 h-14 rounded-[1.5rem] bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 disabled:opacity-50 active:scale-[0.98]"
        >
          {isSubmittingProfile ? <Loader2 className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
          Save Profile Changes
        </button>
        {profileStatus && (
          <motion.p 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-[11px] text-center text-slate-500 font-bold px-4 leading-relaxed italic"
          >
            {profileStatus}
          </motion.p>
        )}
      </div>
    </motion.div>
  );
}
