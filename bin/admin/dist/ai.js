"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateAssistResponse = generateAssistResponse;
const ai_1 = require("ai");
const openai_1 = require("@ai-sdk/openai");
const json_1 = require("./json");
const prisma_1 = require("./prisma");
const env_1 = require("./env");
const systemPrompt = `You are dvoGPT, an assistant for domestic violence order workflows and survivor support coordination.

Priorities:
- Put immediate safety first. If the user indicates imminent danger, advise contacting 911 or local emergency services immediately.
- Do not present legal, medical, or housing content as guaranteed outcomes.
- Be careful with housing, therapy, and benefits guidance. Offer options, caveats, and practical next actions.
- Keep responses structured for case workers: summary, risks, recommended actions, follow-up questions.
- Avoid speculation and avoid overclaiming that a resource is available without verification.`;
function buildFallbackResponse(input) {
    return {
        summary: `AI provider is not configured yet. Captured request for ${input.purpose}.`,
        risks: input.purpose === 'triage' ? ['Review immediate danger and emergency escalation status manually.'] : [],
        recommendedActions: [
            'Configure OPENAI_API_KEY to enable live AI assistance.',
            'Use the intake and resource endpoints to continue collecting housing, therapy, and benefits data.',
            'Have a human reviewer validate high-risk recommendations before use.'
        ],
        followUpQuestions: [
            'What county and state is the survivor located in?',
            'Is emergency housing needed within the next 24 hours?',
            'Are there existing court dates, benefit deadlines, or therapy requirements?'
        ]
    };
}
async function generateAssistResponse(input) {
    const apiKey = (0, env_1.getEnv)('OPENAI_API_KEY');
    if (!apiKey) {
        const fallback = buildFallbackResponse(input);
        const session = await prisma_1.prisma.aiSession.create({
            data: {
                survivorProfileId: input.survivorProfileId,
                model: input.model,
                purpose: input.purpose,
                systemPromptVersion: 'v1',
                input: (0, json_1.toPrismaJson)(input),
                output: (0, json_1.toPrismaJson)(fallback)
            }
        });
        return { sessionId: session.id, output: fallback, provider: 'fallback' };
    }
    const result = await (0, ai_1.generateText)({
        model: (0, openai_1.openai)(input.model),
        system: systemPrompt,
        prompt: JSON.stringify({
            prompt: input.prompt,
            purpose: input.purpose,
            context: input.context ?? {}
        })
    });
    const output = {
        summary: result.text,
        generatedAt: new Date().toISOString()
    };
    const session = await prisma_1.prisma.aiSession.create({
        data: {
            survivorProfileId: input.survivorProfileId,
            model: input.model,
            purpose: input.purpose,
            systemPromptVersion: 'v1',
            input: (0, json_1.toPrismaJson)(input),
            output: (0, json_1.toPrismaJson)(output)
        }
    });
    return { sessionId: session.id, output, provider: 'openai' };
}
