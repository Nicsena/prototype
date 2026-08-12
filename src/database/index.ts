import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import { env } from "../config/env";
import path from "node:path";
import { existsSync, mkdirSync, statSync } from "fs";
import * as schema from "./schema";

class Database {

    static dataDir: string;

    static dataFile: string;

    static path: string;

    static client: ReturnType<typeof createClient> | undefined;

    static db: ReturnType<typeof drizzle> | undefined;

    static initialized: boolean;

    // static reconnecting: boolean;

    static init() {
        if(Database.initialized) return;
        Database.dataDir = env.DATA_DIR || "./data/";
        Database.dataFile = env.DATABASE_FILE || "app.db";
        Database.path = path.join(Database.dataDir, Database.dataFile);
        
        if (!existsSync(Database.dataDir)) {
            mkdirSync(Database.dataDir, { recursive: true });
        };

        Database.initialized = true;
    }

    static async connect(testMode: boolean = false) {
        if (Database.client) {
            if(Database.client.closed) {
                try {
                    // Database.reconnecting = true;
                    await Database.client.reconnect();
                    // Database.reconnecting = false;
                } catch (error) {
                    throw error;
                } finally {
                    // Database.reconnecting  = false;
                }
            }

            const status = await Database.checkConnection();
            if(!status) {
                throw new Error("Database connection failed.");
            }

            return Database.db;
        }

        try {

            const client = createClient({
                url: `file:${Database.path}`
            });

            Database.client = client;
            Database.db = drizzle({ client: client });

            const status = await Database.checkConnection();
            if(!status) throw new Error("Database is not connected. Exiting.");

            return Database.db;
        } catch (error) {
            console.error("Failed to connect to database:", error);
            throw error;
        }
}

    static async checkConnection(): Promise<boolean> {
        try {
            if(!Database.client) return false;
            if(Database.client.closed) return false;

            await Database.client.execute("SELECT 1")

            return true;
        } catch (error) {
            // console.error(error);
            return false
        }
    }

}

export default Database;