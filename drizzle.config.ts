// import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
import path from "node:path";
import { env } from "./src/config/env";

export default defineConfig({
    out: './drizzle',
    schema: './src/database/schema.ts',
    dialect: 'sqlite',
    dbCredentials: {
        url: `file:${path.join(env!.DATA_DIR, env!.DATABASE_FILE)}`,
    },
});