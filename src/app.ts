import express, {type Express} from "express";
import type { IDatabase } from "./services/db/IDatabase.js";
import studentRoutes from "./routes/studentRoutes.js";

export function createApp(database:IDatabase): Express{
    const app = express();
    app.use(express.json())

    database.connect();

    app.use("/students",studentRoutes);

    return app
}

