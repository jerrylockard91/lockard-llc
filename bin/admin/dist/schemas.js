"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleCameraSchema = exports.updateCameraSchema = exports.createCameraSchema = exports.resourceSearchSchema = exports.resourceCategorySchema = exports.assistSchema = exports.intakeSchema = void 0;
const zod_1 = require("zod");
const prisma_types_1 = require("./prisma-types");
exports.intakeSchema = zod_1.z.object({
    survivorProfileId: zod_1.z.string().cuid().optional(),
    displayName: zod_1.z.string().trim().min(1).max(120).optional(),
    county: zod_1.z.string().trim().min(1).max(120).optional(),
    state: zod_1.z.string().trim().min(2).max(80).optional(),
    zipCode: zod_1.z.string().trim().min(3).max(20).optional(),
    preferredLanguage: zod_1.z.string().trim().min(2).max(80).optional(),
    hasChildren: zod_1.z.boolean().optional(),
    needsEmergencyHousing: zod_1.z.boolean().optional(),
    needsTherapy: zod_1.z.boolean().optional(),
    needsBenefitsHelp: zod_1.z.boolean().optional(),
    needsLegalHelp: zod_1.z.boolean().optional(),
    needsTransportation: zod_1.z.boolean().optional(),
    needsSafetyPlanning: zod_1.z.boolean().optional(),
    riskNotes: zod_1.z.string().trim().max(2000).optional(),
    situationSummary: zod_1.z.string().trim().min(10).max(5000),
    immediateDanger: zod_1.z.boolean().default(false),
    housingUrgency: zod_1.z.string().trim().max(200).optional(),
    therapyInterest: zod_1.z.string().trim().max(200).optional(),
    benefitsInterest: zod_1.z.string().trim().max(200).optional(),
    legalNeeds: zod_1.z.string().trim().max(400).optional(),
    notes: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional()
});
exports.assistSchema = zod_1.z.object({
    survivorProfileId: zod_1.z.string().cuid().optional(),
    prompt: zod_1.z.string().trim().min(5).max(8000),
    purpose: zod_1.z.enum(['triage', 'resource_planning', 'housing_support', 'benefits_support', 'therapy_support']).default('triage'),
    model: zod_1.z.string().trim().min(1).max(120).default('gpt-4.1-mini'),
    context: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional()
});
exports.resourceCategorySchema = zod_1.z.nativeEnum(prisma_types_1.ResourceCategory);
exports.resourceSearchSchema = zod_1.z.object({
    survivorProfileId: zod_1.z.string().cuid().optional(),
    category: exports.resourceCategorySchema,
    query: zod_1.z.string().trim().min(2).max(500),
    location: zod_1.z.object({
        city: zod_1.z.string().trim().min(1).max(120).optional(),
        state: zod_1.z.string().trim().min(2).max(80).optional(),
        zipCode: zod_1.z.string().trim().min(3).max(20).optional()
    }).optional(),
    filters: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional()
});
exports.createCameraSchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(1).max(200),
    location: zod_1.z.string().trim().min(1).max(200),
    rtspUrl: zod_1.z.string().trim().min(1).max(500),
    username: zod_1.z.string().trim().min(1).max(200).optional(),
    password: zod_1.z.string().min(1).max(200).optional(),
    resolution: zod_1.z.string().trim().min(1).max(50),
    fps: zod_1.z.number().int().positive(),
    isActive: zod_1.z.boolean().default(true)
});
exports.updateCameraSchema = exports.createCameraSchema.partial();
exports.toggleCameraSchema = zod_1.z.object({
    isActive: zod_1.z.boolean()
});
