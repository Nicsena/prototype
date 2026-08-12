import Settings from "../config/settings.js";
import Database from '../database/index.js';
import { settings } from "../database/schema.js";
import { randomNum, wait } from '../utils';

(async () => {

    console.log("[DATABASE DEBUG] DATA_DIR:", Database.dataDir);
    console.log("[DATABASE DEBUG] DATABASE_FILE:", Database.dataFile);
    console.log("[DATABASE DEBUG] Database path:", Database.path);

    console.log("[DATABASE] Initializing Data.")
    Database.init();
    console.log("[DATABASE] Initialized Data.")

    console.log("[DATABASE DEBUG] DATA_DIR:", Database.dataDir);
    console.log("[DATABASE DEBUG] DATABASE_FILE:", Database.dataFile);
    console.log("[DATABASE DEBUG] Database path:", Database.path);

    console.log(`[DATABASE] Connecting to Database.`)
    await Database.connect();
    const database = Database.db;
    
    if (!database) {
        console.error("Database is not initialized yet.");
        return process.exit(1);
    }

    const dbStatus = await Database.checkConnection();
    console.log(`[DATABASE] Connection status: ${dbStatus}`);

    console.log(`[DATABASE] Checking for any settings rows.`)
    const result = await database.select().from(settings).limit(10);
    console.log(result);

    console.log(`[SETTINGS] Getting key test`)
    const settingGet = await Settings.get("test");
    console.log(settingGet)

    console.log(`[SETTINGS] Setting key test`)
    const settingSet = await Settings.set("test", "test value");
    console.log(settingSet)

    console.log(`[SETTINGS] Getting key test again`)
    const settingGetTwo = await Settings.get("test");
    console.log(settingGetTwo)

})();