import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Add the OR operator here to prevent "undefined" errors
    url: process.env.DATABASE_URL || "file:./dev.db",
  },
});