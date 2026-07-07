import { ResourceSearchResponse } from '../types';

export type RightTab = 'menu' | 'housing' | 'petpass' | 'food' | 'resources' | 'profile' | 'settings';

export interface RightPanelProps {
  activeTab: RightTab;
  setActiveTab: (tab: RightTab) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  
  // Profile state
  profile: {
    displayName: string;
    city: string;
    county: string;
    stateName: string;
    zipCode: string;
    preferredLanguage: string;
    situationSummary: string;
    immediateDanger: boolean;
    needsEmergencyHousing: boolean;
    needsTherapy: boolean;
    needsBenefitsHelp: boolean;
    hasChildren: boolean;
    hasPets: boolean;
  };
  setProfileField: (field: string, value: any) => void;
  handleProfileSave: () => Promise<void>;
  isSubmittingProfile: boolean;
  profileStatus: string;

  // Search state
  panelResults: Record<'housing' | 'food' | 'resources', ResourceSearchResponse['results']>;
  panelStatus: Record<'housing' | 'food' | 'resources', string>;
  isSearchingPanel: boolean;
  runPanelSearch: (target: 'housing' | 'food' | 'resources') => Promise<void>;
  resourceQuery: string;
  setResourceQuery: (query: string) => void;

  // Global actions
  handleSignOut: () => void;
  handleClearCache: () => void;
}
