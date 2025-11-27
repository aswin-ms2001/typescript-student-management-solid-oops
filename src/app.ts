import express, {type Express} from "express";
import type { IDatabase } from "./services/db/IDatabase.js";

export function createApp(database:IDatabase): Express{
    const app = express();
    app.use(express.json())

    database.connect();

    return app
}

