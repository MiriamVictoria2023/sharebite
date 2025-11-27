// prisma.config.ts
import "dotenv/config"; // loads .env for local dev
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  // path to your Prisma schema file
  schema: "prisma/schema.prisma",

  // migrations location (default is okay)
  migrations: {
    path: "prisma/migrations",
  },

  // IMPORTANT: the connection URL moved here for Prisma v7+
  datasource: {
    // use the DATABASE_URL from your .env
    url: env("DATABASE_URL"),
  },

  // keep engine setting only if needed; avoid custom engine lines unless you added them intentionally
});
