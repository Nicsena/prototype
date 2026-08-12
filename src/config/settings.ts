import { env } from "./env";
import Database from "./../database/index";
import { settings } from "./../database/schema";
import { eq } from "drizzle-orm";

type Setting = {
    id: number;
    key: string;
    value: string | null;
} | undefined

class Settings {

    constructor() {
        
    };

    static async test() {
        const database = Database.db;
        if (!database) {
            throw new Error("Database is not initialized");
        }
    }

    static async set(key: string, value: any) {
        const database = Database.db;
        await database?.insert(settings).values({ key: key, value: JSON.stringify(value) }).onConflictDoUpdate({ target: settings.key, set: { value: JSON.stringify(value) } });;
    }

    static async get(key: string) {
        const database = Database.db;
        if(!database) return;

        const setting: Setting[] = (await database.select().from(settings).where(eq(settings.key, key)).limit(1));

        // if(!row || row.value == null) return;

        try { 
            const value = setting JSON.parse(setting?.[0]?.value);

            // TODO: Add setting caching.

            return value
        } catch(e) {
            return setting;
        }
    }
    
    static async del(key: string) {
        const database = Database.db;

        const setting = await database?.select().from(settings).where(eq(settings.key, key)).limit(1);
        if(!setting) return;

        if(setting)
        
        database?.delete(settings).where(eq(settings.key, key));
    }

}


export default Settings;