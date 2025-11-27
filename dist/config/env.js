import dotenv from "dotenv";
dotenv.config();
function getEnv(key) {
    const value = process.env[key];
    if (!value) {
        throw new Error(`Missing required environment variable: ${key}`);
    }
    return value;
}
export const ENV = {
    PORT: getEnv("PORT"),
    MONGO_URI: getEnv("MONGO_URI")
};
//# sourceMappingURL=env.js.map