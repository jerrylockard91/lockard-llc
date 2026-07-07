'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { HeartHandshake, Home, Loader2, PawPrint, UtensilsCrossed, X } from 'lucide-react';

import { launcherOrder, type ModuleKey, type ModuleWindowState } from './types';

type Props = {
  windows: Record<ModuleKey, ModuleWindowState>;
  onCloseWindow: (key: ModuleKey) => void;
};

function windowIcon(key: ModuleKey) {
  if (key === 'housing') return <Home className="h-4 w-4" />;
  if (key === 'food') return <UtensilsCrossed className="h-4 w-4" />;
  if (key === 'therapy') return <HeartHandshake className="h-4 w-4" />;
  return <PawPrint className="h-4 w-4" />;
}

export function WorkspaceFloating({ windows, onCloseWindow }: Props) {
  return (
    <>
      <AnimatePresence>
        {launcherOrder.map((key, index) => {
          const windowState = windows[key];

          return windowState.open ? (
            <motion.section
              key={key}
              initial={{ opacity: 0, y: 32, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.22, delay: index * 0.03 }}
              className="floating-result-window"
              style={{ right: 24, bottom: 110 + index * 22 }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-slate-800">
                  <span className="rounded-xl bg-teal-50 p-2 text-teal-700">{windowIcon(key)}</span>
                  <div>
                    <p className="text-sm font-semibold">{windowState.title}</p>
                    <p className="text-xs text-slate-500">{windowState.description}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onCloseWindow(key)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition hover:border-teal-300 hover:text-teal-700"
                  aria-label={`Close ${windowState.title}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {windowState.loading ? (
                  <div className="rounded-[1.2rem] bg-slate-50 px-4 py-5 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading results
                    </div>
                  </div>
                ) : (
                  windowState.results.map((result) => (
                    <article key={`${key}-${result.title}`} className="rounded-[1.2rem] bg-slate-50 p-4">
                      <p className="text-sm font-semibold text-slate-900">{result.title}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{result.description}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-slate-400">{result.providerName}</p>
                    </article>
                  ))
                )}
              </div>
            </motion.section>
          ) : null;
        })}
      </AnimatePresence>
    </>
  );
}
