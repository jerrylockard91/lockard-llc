import { PrismaClient } from '@prisma/client';

declare global {
  var __adminPrisma__: PrismaClient | undefined;
}

export const prisma = globalThis.__adminPrisma__ ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalThis.__adminPrisma__ = prisma;
}
