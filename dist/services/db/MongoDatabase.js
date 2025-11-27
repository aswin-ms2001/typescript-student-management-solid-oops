import mongoose from "mongoose";
import { ENV } from "../../config/env.js";
export class MongoDatabase {
    async connect() {
        try {
            await mongoose.connect(ENV.MONGO_URI);
            console.log("MongoDB Connect Successfully");
        }
        catch (error) {
            console.error("MongoDB connection failed:", error);
            process.exit(1);
        }
    }
}
//# sourceMappingURL=MongoDatabase.js.map