import { ResourceCategory } from './prisma-types';
import type { ResourceSearchInput } from './schemas';
type SearchResultItem = {
    title: string;
    description: string;
    category: ResourceCategory;
    providerKey: string;
    providerName: string;
    actionUrl?: string;
    metadata?: Record<string, unknown>;
};
export declare function ensureProviderCatalog(): Promise<void>;
export declare function runResourceSearch(input: ResourceSearchInput): Promise<{
    searchId: string;
    provider: {
        key: string;
        name: string;
        status: string;
    } | null;
    results: SearchResultItem[];
}>;
export {};
