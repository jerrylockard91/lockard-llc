'use client';

import { startTransition, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Loader2,
  PanelRight,
  Send
} from 'lucide-react';

import {
  moduleConfig,
  starterMessages,
  type AssistResponse,
  type IntakeResponse,
  type Message,
  type ResourceSearchResponse
} from './types';
import { RightPanel } from './right-panel';
import { RightTab } from './right-panel/types';

export function ChatUI() {
  const [messages, setMessages] = useState<Message[]>(starterMessages);
  const [prompt, setPrompt] = useState('');
  const [purpose, setPurpose] = useState('triage');

  const [survivorProfileId, setSurvivorProfileId] = useState<string | undefined>();
  
  // Profile state
  const [displayName, setDisplayName] = useState('');
  const [county, setCounty] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('');
  const [situationSummary, setSituationSummary] = useState('');
  const [immediateDanger, setImmediateDanger] = useState(false);
  const [needsEmergencyHousing, setNeedsEmergencyHousing] = useState(false);
  const [needsTherapy, setNeedsTherapy] = useState(false);
  const [needsBenefitsHelp, setNeedsBenefitsHelp] = useState(false);
  const [hasChildren, setHasChildren] = useState(false);
  const [hasPets, setHasPets] = useState(false);
  const [profileStatus, setProfileStatus] = useState('');

  const [isSubmittingPrompt, setIsSubmittingPrompt] = useState(false);
  const [isSubmittingProfile, setIsSubmittingProfile] = useState(false);
  const [isSearchingPanel, setIsSearchingPanel] = useState(false);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [rightTab, setRightTab] = useState<RightTab>('menu');
  const [panelResults, setPanelResults] = useState<Record<'housing' | 'food' | 'resources', ResourceSearchResponse['results']>>({
    housing: [],
    food: [],
    resources: []
  });
  const [panelStatus, setPanelStatus] = useState<Record<'housing' | 'food' | 'resources', string>>({
    housing: '',
    food: '',
    resources: ''
  });
  const [resourceQuery, setResourceQuery] = useState('local support resources');

  const profile = {
    displayName,
    city,
    county,
    stateName,
    zipCode,
    preferredLanguage,
    situationSummary,
    immediateDanger,
    needsEmergencyHousing,
    needsTherapy,
    needsBenefitsHelp,
    hasChildren,
    hasPets
  };

  const setProfileField = (field: string, value: any) => {
    if (field === 'displayName') setDisplayName(value);
    else if (field === 'city') setCity(value);
    else if (field === 'county') setCounty(value);
    else if (field === 'stateName') setStateName(value);
    else if (field === 'zipCode') setZipCode(value);
    else if (field === 'preferredLanguage') setPreferredLanguage(value);
    else if (field === 'situationSummary') setSituationSummary(value);
    else if (field === 'immediateDanger') setImmediateDanger(value);
    else if (field === 'needsEmergencyHousing') setNeedsEmergencyHousing(value);
    else if (field === 'needsTherapy') setNeedsTherapy(value);
    else if (field === 'needsBenefitsHelp') setNeedsBenefitsHelp(value);
    else if (field === 'hasChildren') setHasChildren(value);
    else if (field === 'hasPets') setHasPets(value);
  };

  async function handlePromptSubmit(customPrompt?: string) {
    const nextPrompt = (customPrompt ?? prompt).trim();
    if (!nextPrompt) return;

    setMessages((current) => [...current, { id: `user-${Date.now()}`, role: 'user', content: nextPrompt }]);
    setPrompt('');
    setIsSubmittingPrompt(true);

    try {
      const response = await fetch('/api/ai/assist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          survivorProfileId,
          prompt: nextPrompt,
          purpose,
          context: {
            displayName,
            city,
            county,
            state: stateName,
            zipCode,
            preferredLanguage,
            immediateDanger,
            needsEmergencyHousing,
            needsTherapy,
            needsBenefitsHelp,
            hasChildren,
            hasPets
          }
        })
      });

      const data = (await response.json()) as AssistResponse;
      const summary = [
        data.output.summary,
        ...(data.output.recommendedActions?.length
          ? ['Recommended actions:', ...data.output.recommendedActions.map((item) => `• ${item}`)]
          : []),
        ...(data.output.followUpQuestions?.length
          ? ['Follow-up questions:', ...data.output.followUpQuestions.map((item) => `• ${item}`)]
          : [])
      ].join('\n\n');

      setMessages((current) => [
        ...current,
        {
          id: `assistant-${data.sessionId}`,
          role: 'assistant',
          title: data.provider === 'openai' ? 'AI assist' : 'Fallback assist',
          content: summary
        }
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `assistant-error-${Date.now()}`,
          role: 'assistant',
          title: 'Request failed',
          content: 'The assist request did not complete. Check backend config and try again.'
        }
      ]);
    } finally {
      setIsSubmittingPrompt(false);
    }
  }

  async function handleProfileSave() {
    if (situationSummary.trim().length < 10) {
      setProfileStatus('Add a fuller profile summary before saving.');
      return;
    }

    setIsSubmittingProfile(true);
    setProfileStatus('');

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          survivorProfileId,
          displayName,
          county,
          state: stateName,
          zipCode,
          preferredLanguage,
          hasChildren,
          needsEmergencyHousing,
          needsTherapy,
          needsBenefitsHelp,
          situationSummary,
          immediateDanger,
          notes: {
            city,
            hasPets,
            profileSource: 'firebase-ready-ui'
          }
        })
      });

      const data = (await response.json()) as IntakeResponse;
      setSurvivorProfileId(data.survivorProfileId);
      setProfileStatus(`Profile saved. Survivor ${data.survivorProfileId.slice(0, 8)} is linked and ready for Firebase-backed migration.`);
    } catch {
      setProfileStatus('Profile save failed. Check the API and database configuration.');
    } finally {
      setIsSubmittingProfile(false);
    }
  }

  async function runPanelSearch(target: 'housing' | 'food' | 'resources') {
    setIsSearchingPanel(true);
    setPanelStatus((current) => ({ ...current, [target]: '' }));

    const category = target === 'housing' ? 'HOUSING' : 'BENEFITS';
    const query =
      target === 'housing'
        ? moduleConfig.housing.query
        : target === 'food'
          ? moduleConfig.food.query
          : resourceQuery.trim() || 'local support resources';

    try {
      const response = await fetch('/api/resources/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          survivorProfileId,
          category,
          query,
          location: {
            city,
            state: stateName,
            zipCode
          }
        })
      });

      const data = (await response.json()) as ResourceSearchResponse;
      setPanelResults((current) => ({ ...current, [target]: data.results }));
      setPanelStatus((current) => ({
        ...current,
        [target]: data.results.length > 0 ? `Loaded ${data.results.length} result${data.results.length === 1 ? '' : 's'}.` : 'No results returned.'
      }));
    } catch {
      setPanelResults((current) => ({
        ...current,
        [target]: [
          {
            title: 'Search unavailable',
            description: 'The module could not load results. Check provider configuration and try again.',
            providerName: 'dvoGPT',
            category
          }
        ]
      }));
      setPanelStatus((current) => ({ ...current, [target]: 'Search unavailable right now.' }));
    } finally {
      setIsSearchingPanel(false);
    }
  }

  function handleSignOut() {
    setMessages(starterMessages);
    setPrompt('');
    setSurvivorProfileId(undefined);
    setDisplayName('');
    setCounty('');
    setCity('');
    setStateName('');
    setZipCode('');
    setPreferredLanguage('');
    setSituationSummary('');
    setImmediateDanger(false);
    setNeedsEmergencyHousing(false);
    setNeedsTherapy(false);
    setNeedsBenefitsHelp(false);
    setHasChildren(false);
    setHasPets(false);
    setProfileStatus('Signed out of the local workspace state.');
    setRightTab('menu');
  }

  function handleClearCache() {
    setPanelResults({ housing: [], food: [], resources: [] });
    setPanelStatus({ housing: 'Cache cleared.', food: 'Cache cleared.', resources: 'Cache cleared.' });
  }

  return (
    <main className="min-h-screen bg-[hsl(var(--background))] text-[hsl(var(--foreground))]">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-5 p-4 lg:p-5">
        <motion.section 
          animate={{ flex: rightPanelOpen ? '0 1 1180px' : '1 1 100%' }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
          className="workspace-panel relative flex min-h-[70vh] min-w-0 flex-col overflow-hidden rounded-[2rem]"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.12),transparent_65%)]" />
          <header className="border-b border-slate-200/80 px-6 py-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.26 }}>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-slate-500">Case conversation</p>
                <h2 className="mt-1 font-[family:var(--font-manrope)] text-2xl font-semibold text-slate-900">Domestic violence order support</h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-500">Chat-first workspace for triage, planning, and fast module launch.</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="workspace-hero-chip">Chat-first</span>
                  <span className="workspace-hero-chip">Profile-aware</span>
                  <span className="workspace-hero-chip">Support tabs</span>
                </div>
              </motion.div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 rounded-full bg-teal-50 px-3 py-2 text-xs font-medium text-teal-700"><Bot className="h-4 w-4" />Backend connected</div>
                <button type="button" onClick={() => setRightPanelOpen(true)} className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 transition hover:border-teal-300 hover:text-teal-700 lg:hidden" aria-label="Open right panel"><PanelRight className="h-4 w-4" /></button>
              </div>
            </div>
          </header>

          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
            {messages.map((message) => (
              <motion.article key={message.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }} className={message.role === 'assistant' ? 'message-assistant' : 'message-user'}>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-slate-500">{message.role === 'assistant' ? <Bot className="h-4 w-4" /> : <Send className="h-4 w-4" />}<span>{message.role === 'assistant' ? message.title ?? 'Assistant' : 'You'}</span></div>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-700">{message.content}</p>
              </motion.article>
            ))}
            {isSubmittingPrompt ? <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="message-assistant"><div className="flex items-center gap-3 text-sm text-slate-600"><Loader2 className="h-4 w-4 animate-spin" />dvoGPT is preparing a response.</div></motion.div> : null}
          </div>

          <footer className="border-t border-slate-200/80 px-6 py-5">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.26, delay: 0.05 }} className="rounded-[1.75rem] border border-slate-200 bg-white/95 p-3 shadow-[0_20px_50px_rgba(148,163,184,0.14)] backdrop-blur-md">
              <div className="mb-3 flex flex-wrap gap-2">
                {['triage', 'resource_planning', 'housing_support', 'benefits_support', 'therapy_support'].map((item) => (
                  <button key={item} type="button" onClick={() => setPurpose(item)} className={purpose === item ? 'rounded-full bg-teal-600 px-3 py-1.5 text-xs font-medium text-white shadow-[0_10px_24px_rgba(13,148,136,0.18)]' : 'rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-200'}>{item.replaceAll('_', ' ')}</button>
                ))}
              </div>
              <div className="flex flex-col gap-3 md:flex-row">
                <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Ask dvoGPT for triage, housing, therapy, or benefits support..." className="min-h-28 flex-1 resize-none rounded-[1.25rem] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-400 focus:bg-white" />
                <button type="button" onClick={() => startTransition(() => void handlePromptSubmit())} disabled={isSubmittingPrompt} className="inline-flex items-center justify-center gap-2 rounded-[1.25rem] bg-slate-900 px-5 py-4 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 md:w-40">
                  {isSubmittingPrompt ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}Send
                </button>
              </div>
            </motion.div>
          </footer>
        </motion.section>

        <RightPanel 
          activeTab={rightTab}
          setActiveTab={setRightTab}
          isOpen={rightPanelOpen}
          setIsOpen={setRightPanelOpen}
          profile={profile}
          setProfileField={setProfileField}
          handleProfileSave={handleProfileSave}
          isSubmittingProfile={isSubmittingProfile}
          profileStatus={profileStatus}
          panelResults={panelResults}
          panelStatus={panelStatus}
          isSearchingPanel={isSearchingPanel}
          runPanelSearch={runPanelSearch}
          resourceQuery={resourceQuery}
          setResourceQuery={setResourceQuery}
          handleSignOut={handleSignOut}
          handleClearCache={handleClearCache}
        />
      </div>

      {rightPanelOpen ? <button type="button" aria-label="Close right panel overlay" onClick={() => setRightPanelOpen(false)} className="fixed inset-0 z-20 bg-slate-900/20 backdrop-blur-[2px] lg:hidden" /> : null}
    </main>
  );
}
