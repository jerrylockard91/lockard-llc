import type { AssistInput } from './schemas';
export declare function generateAssistResponse(input: AssistInput): Promise<{
    sessionId: string;
    output: {
        summary: string;
        risks: string[];
        recommendedActions: string[];
        followUpQuestions: string[];
    };
    provider: "fallback";
} | {
    sessionId: string;
    output: {
        summary: string;
        generatedAt: string;
    };
    provider: "openai";
}>;
