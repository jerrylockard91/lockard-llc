"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEnv = getEnv;
exports.hasEnv = hasEnv;
exports.getProviderStatus = getProviderStatus;
const optionalKeys = [
    'OPENAI_API_KEY',
    'BROWSERBASE_API_KEY',
    'BROWSERBASE_PROJECT_ID',
    'ZILLOW_API_KEY',
    'THERAPIST_DIRECTORY_API_KEY',
    'BENEFITS_API_KEY',
    'EAS_THERAPIST_API_KEY'
];
function getEnv(key) {
    const value = process.env[key];
    return value && value.trim().length > 0 ? value : undefined;
}
function hasEnv(key) {
    return Boolean(getEnv(key));
}
function getProviderStatus() {
    return {
        ai: hasEnv('OPENAI_API_KEY'),
        browserAutomation: hasEnv('BROWSERBASE_API_KEY') && hasEnv('BROWSERBASE_PROJECT_ID'),
        housing: hasEnv('ZILLOW_API_KEY'),
        therapists: hasEnv('THERAPIST_DIRECTORY_API_KEY'),
        benefits: hasEnv('BENEFITS_API_KEY'),
        easTherapists: hasEnv('EAS_THERAPIST_API_KEY')
    };
}
