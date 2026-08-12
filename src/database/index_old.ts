import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import path from "node:path";
import fs from "node:fs";

import { env } from "../config/env.js";

const databasePath = path.join(env.DATA_DIR, env.DATABASE_FILE);


const client = await createClient({ url: `file:${databasePath}` });

export const db = await drizzle({ client });