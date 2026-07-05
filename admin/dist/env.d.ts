declare const optionalKeys: readonly ["OPENAI_API_KEY", "BROWSERBASE_API_KEY", "BROWSERBASE_PROJECT_ID", "ZILLOW_API_KEY", "THERAPIST_DIRECTORY_API_KEY", "BENEFITS_API_KEY", "EAS_THERAPIST_API_KEY"];
export type OptionalEnvKey = (typeof optionalKeys)[number];
export declare function getEnv(key: OptionalEnvKey): string | undefined;
export declare function hasEnv(key: OptionalEnvKey): boolean;
export declare function getProviderStatus(): {
    ai: boolean;
    browserAutomation: boolean;
    housing: boolean;
    therapists: boolean;
    benefits: boolean;
    easTherapists: boolean;
};
export {};
