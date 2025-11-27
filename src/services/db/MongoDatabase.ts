import mongoose from "mongoose";
import type { IDatabase } from "./IDatabase.js";
import { ENV } from "../../config/env.js";

export class MongoDatabase implements IDatabase{
    async connect(): Promise<void> {
        try{
            await mongoose.connect(ENV.MONGO_URI);
            console.log("MongoDB Connect Successfully")
        }catch(error){
            console.error("MongoDB connection failed:", error);
            process.exit(1);
        }
    }
}
