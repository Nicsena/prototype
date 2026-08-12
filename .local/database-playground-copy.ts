import sqlite from "better-sqlite3";
import path from "path";
import { existsSync, mkdirSync, statSync } from "fs";
import logger from "./logger.js";

// NOTE: This file (database.ts) is from one of my earlier coding projects.
// The project is playground. A few months ago, I started to rewrite it and
// convert it to typescript but I haven't finished it yet as of today.

class Database {

    static dataDir;

    static path;

    static client;

    static init(args) {

        Database.dataDir = process.env.DATA_DIR || "./data/";
        Database.path = path.join(Database.dataDir, "playground.db");
        
        if (!existsSync(Database.dataDir)) {
            mkdirSync(Database.dataDir, { recursive: true });
        };
        
    };

    static async connect(testMode = false) {

        if (Database.client) return Database.client;

        try {

            Database.client = new sqlite(Database.path);

            await Database.client.pragma("foreign_keys = ON");
            if(testMode) {
                await Database.client.pragma("journal_mode = MEMORY");
            } else {
                await Database.client.pragma("journal_mode = WAL");
            }
            
            await Database.client.pragma("cache_size = -16000");
            await Database.client.pragma("auto_vacuum = INCREMENTAL");
            await Database.client.pragma("synchronous = NORMAL");

            logger.info("database", "= SQLite Config: = ");
            logger.info("database", `Journal Mode: ${await Database.client.pragma("journal_mode", { simple: true })}`);
            logger.info("database", `Cache Size: ${await Database.client.pragma("cache_size", { simple: true })}`);
            logger.info("database", `SQLite Version: ${await Database.client.prepare(`SELECT sqlite_version() AS version`).get().version}`);

            await Database.checkIntegrity();

        } catch(error) {

            logger.error("database", "Failed to connect to SQLite Database.");
            throw error;
        }

    };

    static async disconnect() {

        try {

            logger.info("database", "Closing SQLite database.");

            await Database.client.pragma("wal_checkpoint(TRUNCATE)");
            await Database.client.close();
            Database.client = null;

            logger.info("database", "SQLite Database is now closed.");

        } catch(error) {

            logger.error("database", "Failed to close SQlite Database.");
            throw error;
        }

    }

    static async checkIntegrity() {
        logger.info("database", "Performing a Database Integrity Check. This may take a while.")

        const checkResult = await Database.client.pragma("integrity_check");
        if(checkResult[0].integrity_check === "ok") {
            logger.info("database", "No Database Integrity Issues Found.")
        } else {
            logger.warn("database", "Some Database Integrity Issues has been found!")
            logger.warn("database", `Integrity Issues:\n${checkResult[0].integrity_check}`)
        }
    }

    static getSize() {
        let stats = statSync(Database.path);
        return stats.size;
    }

    static async shrink() {
        await Database.client.exec('VACUUM;');
    }

}

export default Database