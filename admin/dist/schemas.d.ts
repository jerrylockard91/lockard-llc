import { z } from 'zod';
import { ResourceCategory } from './prisma-types';
export declare const intakeSchema: z.ZodObject<{
    survivorProfileId: z.ZodOptional<z.ZodString>;
    displayName: z.ZodOptional<z.ZodString>;
    county: z.ZodOptional<z.ZodString>;
    state: z.ZodOptional<z.ZodString>;
    zipCode: z.ZodOptional<z.ZodString>;
    preferredLanguage: z.ZodOptional<z.ZodString>;
    hasChildren: z.ZodOptional<z.ZodBoolean>;
    needsEmergencyHousing: z.ZodOptional<z.ZodBoolean>;
    needsTherapy: z.ZodOptional<z.ZodBoolean>;
    needsBenefitsHelp: z.ZodOptional<z.ZodBoolean>;
    needsLegalHelp: z.ZodOptional<z.ZodBoolean>;
    needsTransportation: z.ZodOptional<z.ZodBoolean>;
    needsSafetyPlanning: z.ZodOptional<z.ZodBoolean>;
    riskNotes: z.ZodOptional<z.ZodString>;
    situationSummary: z.ZodString;
    immediateDanger: z.ZodDefault<z.ZodBoolean>;
    housingUrgency: z.ZodOptional<z.ZodString>;
    therapyInterest: z.ZodOptional<z.ZodString>;
    benefitsInterest: z.ZodOptional<z.ZodString>;
    legalNeeds: z.ZodOptional<z.ZodString>;
    notes: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    situationSummary: string;
    immediateDanger: boolean;
    survivorProfileId?: string | undefined;
    displayName?: string | undefined;
    county?: string | undefined;
    state?: string | undefined;
    zipCode?: string | undefined;
    preferredLanguage?: string | undefined;
    hasChildren?: boolean | undefined;
    needsEmergencyHousing?: boolean | undefined;
    needsTherapy?: boolean | undefined;
    needsBenefitsHelp?: boolean | undefined;
    needsLegalHelp?: boolean | undefined;
    needsTransportation?: boolean | undefined;
    needsSafetyPlanning?: boolean | undefined;
    riskNotes?: string | undefined;
    housingUrgency?: string | undefined;
    therapyInterest?: string | undefined;
    benefitsInterest?: string | undefined;
    legalNeeds?: string | undefined;
    notes?: Record<string, unknown> | undefined;
}, {
    situationSummary: string;
    survivorProfileId?: string | undefined;
    displayName?: string | undefined;
    county?: string | undefined;
    state?: string | undefined;
    zipCode?: string | undefined;
    preferredLanguage?: string | undefined;
    hasChildren?: boolean | undefined;
    needsEmergencyHousing?: boolean | undefined;
    needsTherapy?: boolean | undefined;
    needsBenefitsHelp?: boolean | undefined;
    needsLegalHelp?: boolean | undefined;
    needsTransportation?: boolean | undefined;
    needsSafetyPlanning?: boolean | undefined;
    riskNotes?: string | undefined;
    immediateDanger?: boolean | undefined;
    housingUrgency?: string | undefined;
    therapyInterest?: string | undefined;
    benefitsInterest?: string | undefined;
    legalNeeds?: string | undefined;
    notes?: Record<string, unknown> | undefined;
}>;
export declare const assistSchema: z.ZodObject<{
    survivorProfileId: z.ZodOptional<z.ZodString>;
    prompt: z.ZodString;
    purpose: z.ZodDefault<z.ZodEnum<["triage", "resource_planning", "housing_support", "benefits_support", "therapy_support"]>>;
    model: z.ZodDefault<z.ZodString>;
    context: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    model: string;
    prompt: string;
    purpose: "triage" | "resource_planning" | "housing_support" | "benefits_support" | "therapy_support";
    survivorProfileId?: string | undefined;
    context?: Record<string, unknown> | undefined;
}, {
    prompt: string;
    model?: string | undefined;
    survivorProfileId?: string | undefined;
    purpose?: "triage" | "resource_planning" | "housing_support" | "benefits_support" | "therapy_support" | undefined;
    context?: Record<string, unknown> | undefined;
}>;
export declare const resourceCategorySchema: z.ZodNativeEnum<typeof ResourceCategory>;
export declare const resourceSearchSchema: z.ZodObject<{
    survivorProfileId: z.ZodOptional<z.ZodString>;
    category: z.ZodNativeEnum<typeof ResourceCategory>;
    query: z.ZodString;
    location: z.ZodOptional<z.ZodObject<{
        city: z.ZodOptional<z.ZodString>;
        state: z.ZodOptional<z.ZodString>;
        zipCode: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        state?: string | undefined;
        zipCode?: string | undefined;
        city?: string | undefined;
    }, {
        state?: string | undefined;
        zipCode?: string | undefined;
        city?: string | undefined;
    }>>;
    filters: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    query: string;
    category: ResourceCategory;
    survivorProfileId?: string | undefined;
    location?: {
        state?: string | undefined;
        zipCode?: string | undefined;
        city?: string | undefined;
    } | undefined;
    filters?: Record<string, unknown> | undefined;
}, {
    query: string;
    category: ResourceCategory;
    survivorProfileId?: string | undefined;
    location?: {
        state?: string | undefined;
        zipCode?: string | undefined;
        city?: string | undefined;
    } | undefined;
    filters?: Record<string, unknown> | undefined;
}>;
export type IntakeInput = z.infer<typeof intakeSchema>;
export type AssistInput = z.infer<typeof assistSchema>;
export type ResourceSearchInput = z.infer<typeof resourceSearchSchema>;
