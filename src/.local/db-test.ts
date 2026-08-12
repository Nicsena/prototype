import Database from '../database/index.js';
import { test } from "../database/schema.js";
import { randomNum, wait } from '../utils';

console.log(`New Database (database/index.ts) test`);
console.log("- Now a class.");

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

    console.log(`[DATABASE] Checking for any rows.`)
    const result = await database.select().from(test).limit(1);

    if(result.length === 0) {
        console.log("[DATABASE] No rows found. Making a new row.");

        const rowData = {
            message: `Test - ${randomNum(0, 1000000)}`
        };

        await database.insert(test).values(rowData);
    }
    
    const finalResult = await database.select().from(test).limit(1);
    console.log(`[DATABASE] Row found - ${JSON.stringify(finalResult)}`);

    console.log(`[DATABASE] Disconnecting`)
    await database.$client.close();

    const finalDbStatus = await Database.checkConnection();
    console.log(`[DATABASE] Connection status: ${finalDbStatus}`);

    console.log(`[DATABASE] Reconnecting again.`)
    await Database.connect();

    
})()