import { PrismaClient } from "@/lib/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Standard `pg` (node-postgres) driver adapter: works against the local `prisma dev` server
// and against Neon in production (Neon speaks the regular Postgres wire protocol over TCP,
// so this doesn't require Neon's edge/serverless HTTP driver).
const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Reuse a single client across hot reloads in dev so we don't exhaust DB connections.
export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
