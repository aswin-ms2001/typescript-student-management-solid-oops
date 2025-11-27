import { createApp } from "./app.js";
import { MongoDatabase } from "./services/db/MongoDatabase.js";
import { ENV } from "./config/env.js";

async function startServer():Promise<void> {
    const database = new MongoDatabase();
    const app = createApp(database);

    app.listen(ENV.PORT,()=>{
        console.log(`Server running on port ${ENV.PORT}`);
    })
};

startServer();