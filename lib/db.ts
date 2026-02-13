import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { createClient } from "@libsql/client";
import path from "path";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

const setupPrisma = () => {
  // 1. Construct an ABSOLUTE path to the database file
  // This avoids "undefined" or relative path errors in Next.js runtime
  const dbPath = path.join(process.cwd(), "dev.db");
  const connectionUrl = `file:${dbPath}`;

  console.log(`[DB] Connecting to: ${connectionUrl}`);

  // 2. Create the low-level database driver
  const libsql = createClient({
    url: connectionUrl,
  });

  // 3. Create the Prisma adapter
  const adapter = new PrismaLibSql(libsql as any);

  // 4. Instantiate Prisma
  return new PrismaClient({ adapter });
};

export const db = globalForPrisma.prisma || setupPrisma();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = db;
}