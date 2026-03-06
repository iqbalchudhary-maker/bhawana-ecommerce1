import { PrismaClient } from "@prisma/client";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // Yeh terminal mein aapko har SQL query dikhayega
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;