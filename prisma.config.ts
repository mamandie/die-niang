import { config as loadEnv } from "dotenv"
import { defineConfig } from "prisma/config"

loadEnv({ path: ".env.local" })
loadEnv({ path: ".env" })

const databaseUrl = process.env.DATABASE_URL
const isGenerateCommand = process.argv.includes("generate")

if (!databaseUrl && !isGenerateCommand) {
  throw new Error("DATABASE_URL manque. Crée le fichier .env.local avant d’utiliser Prisma.")
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: databaseUrl ?? "postgresql://generated-client-only@127.0.0.1:5432/portfolio",
  },
})
