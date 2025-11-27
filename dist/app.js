import express, {} from "express";
export function createApp(database) {
    const app = express();
    app.use(express.json());
    database.connect();
    return app;
}
//# sourceMappingURL=app.js.map