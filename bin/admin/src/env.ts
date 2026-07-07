const optionalKeys = [
  'OPENAI_API_KEY',
  'BROWSERBASE_API_KEY',
  'BROWSERBASE_PROJECT_ID',
  'ZILLOW_API_KEY',
  'THERAPIST_DIRECTORY_API_KEY',
  'BENEFITS_API_KEY',
  'EAS_THERAPIST_API_KEY'
] as const;

export type OptionalEnvKey = (typeof optionalKeys)[number];

export function getEnv(key: OptionalEnvKey): string | undefined {
  const value = process.env[key];
  return value && value.trim().length > 0 ? value : undefined;
}

export function hasEnv(key: OptionalEnvKey): boolean {
  return Boolean(getEnv(key));
}

export function getProviderStatus() {
  return {
    ai: hasEnv('OPENAI_API_KEY'),
    browserAutomation: hasEnv('BROWSERBASE_API_KEY') && hasEnv('BROWSERBASE_PROJECT_ID'),
    housing: hasEnv('ZILLOW_API_KEY'),
    therapists: hasEnv('THERAPIST_DIRECTORY_API_KEY'),
    benefits: hasEnv('BENEFITS_API_KEY'),
    easTherapists: hasEnv('EAS_THERAPIST_API_KEY')
  };
}
