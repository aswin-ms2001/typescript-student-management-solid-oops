import express, {} from "express";
import studentRoutes from "./routes/studentRoutes.js";
export function createApp(database) {
    const app = express();
    app.use(express.json());
    database.connect();
    app.use("/students", studentRoutes);
    return app;
}
//# sourceMappingURL=app.js.map