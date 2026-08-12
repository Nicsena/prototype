import "dotenv/config";
import path from "node:path";
import { z } from "zod";


const EnvSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "staging", "testing"]).default("development"),
    TZ: z.string().optional().default("UTC"),
    PORT: z.string().optional().default("3000"),
    DATA_DIR: z.string().default("./data"),
    DATABASE_FILE: z.string().default("app.db"),
    DATABASE_URL: z.string().optional()
});

const parsedEnv = EnvSchema.safeParse(process.env);

if (!parsedEnv.success) {
    const issues = parsedEnv.error.issues.map(issue => ({
        path: issue.path,
        expected: "expected" in issue ? issue.expected : "unknown",
        code: issue.code,
        message: issue.message,
    }));

    console.error("Invalid environment variables:", issues);
    // throw new Error("Invalid environment variables");
    process.exit(1);
};

export const env = parsedEnv.data;