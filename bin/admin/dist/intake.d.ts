import type { IntakeInput } from './schemas';
export declare function saveIntake(input: IntakeInput): Promise<{
    survivorProfileId: string;
    intakeId: string;
}>;
