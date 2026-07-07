import { prisma } from './prisma';
import { toPrismaJson } from './json';
import type { IntakeInput } from './schemas';

function buildProfileWriteData(input: IntakeInput) {
  return {
    ...(input.displayName !== undefined ? { displayName: input.displayName } : {}),
    ...(input.county !== undefined ? { county: input.county } : {}),
    ...(input.state !== undefined ? { state: input.state } : {}),
    ...(input.zipCode !== undefined ? { zipCode: input.zipCode } : {}),
    ...(input.preferredLanguage !== undefined ? { preferredLanguage: input.preferredLanguage } : {}),
    ...(input.hasChildren !== undefined ? { hasChildren: input.hasChildren } : {}),
    ...(input.needsEmergencyHousing !== undefined ? { needsEmergencyHousing: input.needsEmergencyHousing } : {}),
    ...(input.needsTherapy !== undefined ? { needsTherapy: input.needsTherapy } : {}),
    ...(input.needsBenefitsHelp !== undefined ? { needsBenefitsHelp: input.needsBenefitsHelp } : {}),
    ...(input.needsLegalHelp !== undefined ? { needsLegalHelp: input.needsLegalHelp } : {}),
    ...(input.needsTransportation !== undefined ? { needsTransportation: input.needsTransportation } : {}),
    ...(input.needsSafetyPlanning !== undefined ? { needsSafetyPlanning: input.needsSafetyPlanning } : {}),
    ...(input.riskNotes !== undefined ? { riskNotes: input.riskNotes } : {})
  };
}

export async function saveIntake(input: IntakeInput) {
  let survivorProfileId = input.survivorProfileId;
  const profileData = buildProfileWriteData(input);

  if (survivorProfileId) {
    await prisma.survivorProfile.update({
      where: { id: survivorProfileId },
      data: profileData
    });
  } else {
    const profile = await prisma.survivorProfile.create({
      data: {
        ...profileData,
        needsEmergencyHousing: input.needsEmergencyHousing ?? false,
        needsTherapy: input.needsTherapy ?? false,
        needsBenefitsHelp: input.needsBenefitsHelp ?? false,
        needsLegalHelp: input.needsLegalHelp ?? false,
        needsTransportation: input.needsTransportation ?? false,
        needsSafetyPlanning: input.needsSafetyPlanning ?? false
      }
    });

    survivorProfileId = profile.id;
  }

  const intake = await prisma.intakeSubmission.create({
    data: {
      survivorProfileId,
      situationSummary: input.situationSummary,
      immediateDanger: input.immediateDanger,
      housingUrgency: input.housingUrgency,
      therapyInterest: input.therapyInterest,
      benefitsInterest: input.benefitsInterest,
      legalNeeds: input.legalNeeds,
      notes: input.notes ? toPrismaJson(input.notes) : undefined
    }
  });

  return {
    survivorProfileId,
    intakeId: intake.id
  };
}
