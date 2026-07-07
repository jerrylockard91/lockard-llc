import { z } from 'zod';

import { ResourceCategory } from './prisma-types';

export const intakeSchema = z.object({
  survivorProfileId: z.string().cuid().optional(),
  displayName: z.string().trim().min(1).max(120).optional(),
  county: z.string().trim().min(1).max(120).optional(),
  state: z.string().trim().min(2).max(80).optional(),
  zipCode: z.string().trim().min(3).max(20).optional(),
  preferredLanguage: z.string().trim().min(2).max(80).optional(),
  hasChildren: z.boolean().optional(),
  needsEmergencyHousing: z.boolean().optional(),
  needsTherapy: z.boolean().optional(),
  needsBenefitsHelp: z.boolean().optional(),
  needsLegalHelp: z.boolean().optional(),
  needsTransportation: z.boolean().optional(),
  needsSafetyPlanning: z.boolean().optional(),
  riskNotes: z.string().trim().max(2000).optional(),
  situationSummary: z.string().trim().min(10).max(5000),
  immediateDanger: z.boolean().default(false),
  housingUrgency: z.string().trim().max(200).optional(),
  therapyInterest: z.string().trim().max(200).optional(),
  benefitsInterest: z.string().trim().max(200).optional(),
  legalNeeds: z.string().trim().max(400).optional(),
  notes: z.record(z.string(), z.unknown()).optional()
});

export const assistSchema = z.object({
  survivorProfileId: z.string().cuid().optional(),
  prompt: z.string().trim().min(5).max(8000),
  purpose: z.enum(['triage', 'resource_planning', 'housing_support', 'benefits_support', 'therapy_support']).default('triage'),
  model: z.string().trim().min(1).max(120).default('gpt-4.1-mini'),
  context: z.record(z.string(), z.unknown()).optional()
});

export const resourceCategorySchema = z.nativeEnum(ResourceCategory);

export const resourceSearchSchema = z.object({
  survivorProfileId: z.string().cuid().optional(),
  category: resourceCategorySchema,
  query: z.string().trim().min(2).max(500),
  location: z.object({
    city: z.string().trim().min(1).max(120).optional(),
    state: z.string().trim().min(2).max(80).optional(),
    zipCode: z.string().trim().min(3).max(20).optional()
  }).optional(),
  filters: z.record(z.string(), z.unknown()).optional()
});

export const createCameraSchema = z.object({
  name: z.string().trim().min(1).max(200),
  location: z.string().trim().min(1).max(200),
  rtspUrl: z.string().trim().min(1).max(500),
  username: z.string().trim().min(1).max(200).optional(),
  password: z.string().min(1).max(200).optional(),
  resolution: z.string().trim().min(1).max(50),
  fps: z.number().int().positive(),
  isActive: z.boolean().default(true)
});

export const updateCameraSchema = createCameraSchema.partial();

export const toggleCameraSchema = z.object({
  isActive: z.boolean()
});

export type IntakeInput = z.infer<typeof intakeSchema>;
export type AssistInput = z.infer<typeof assistSchema>;
export type ResourceSearchInput = z.infer<typeof resourceSearchSchema>;
export type CreateCameraInput = z.infer<typeof createCameraSchema>;
export type UpdateCameraInput = z.infer<typeof updateCameraSchema>;
export type ToggleCameraInput = z.infer<typeof toggleCameraSchema>;
