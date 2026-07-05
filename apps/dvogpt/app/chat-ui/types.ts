export type ProviderRecord = {
  key: string;
  name: string;
  status: 'ACTIVE' | 'DISABLED' | 'UNCONFIGURED';
};

export type ProviderStatusResponse = {
  ok: boolean;
  providers: ProviderRecord[];
};

export type SearchResultItem = {
  title: string;
  description: string;
  providerName: string;
  category: string;
};

export type ResourceSearchResponse = {
  ok: boolean;
  results: SearchResultItem[];
};

export type AssistResponse = {
  ok: boolean;
  sessionId: string;
  output: {
    summary: string;
    recommendedActions?: string[];
    followUpQuestions?: string[];
  };
  provider: 'openai' | 'fallback';
};

export type IntakeResponse = {
  ok: boolean;
  survivorProfileId: string;
  intakeId: string;
};

export type Message = {
  id: string;
  role: 'assistant' | 'user';
  title?: string;
  content: string;
};

export type ModuleKey = 'housing' | 'food' | 'therapy' | 'petpass';

export type ModuleWindowState = {
  open: boolean;
  loading: boolean;
  title: string;
  category?: 'HOUSING' | 'BENEFITS' | 'THERAPY';
  query: string;
  description: string;
  results: SearchResultItem[];
};

export const starterMessages: Message[] = [
  {
    id: 'welcome',
    role: 'assistant',
    title: 'dvoGPT workspace',
    content:
      'Start by saving the survivor profile on the right. Then use chat for triage and open the bottom-right launcher for housing, food, therapy, or petpass support windows.'
  }
];

export const quickPrompts = [
  'Create a domestic violence order triage summary.',
  'Draft a safety-first next-step plan.',
  'List urgent housing follow-up questions.',
  'Prepare benefits and food support questions for case intake.'
];

export const moduleConfig: Record<ModuleKey, Omit<ModuleWindowState, 'open' | 'loading' | 'results'>> = {
  housing: {
    title: 'Housing Window',
    category: 'HOUSING',
    query: 'safe housing options',
    description: 'Housing options, relocation support, and affordability direction.'
  },
  food: {
    title: 'Food Window',
    category: 'BENEFITS',
    query: 'SNAP and food support',
    description: 'Food support, SNAP planning, and benefits follow-up.'
  },
  therapy: {
    title: 'Therapy Window',
    category: 'THERAPY',
    query: 'trauma informed therapy',
    description: 'Therapist planning and trauma-support coordination.'
  },
  petpass: {
    title: 'PetPass Window',
    query: 'pet safety handoff',
    description: 'Pet boarding, pet transport, and pet-safe relocation planning.'
  }
};

export const launcherOrder: ModuleKey[] = ['housing', 'food', 'therapy', 'petpass'];

export function buildInitialWindows(): Record<ModuleKey, ModuleWindowState> {
  return {
    housing: { ...moduleConfig.housing, open: false, loading: false, results: [] },
    food: { ...moduleConfig.food, open: false, loading: false, results: [] },
    therapy: { ...moduleConfig.therapy, open: false, loading: false, results: [] },
    petpass: { ...moduleConfig.petpass, open: false, loading: false, results: [] }
  };
}
