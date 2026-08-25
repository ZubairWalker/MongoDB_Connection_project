import mongoose from "mongoose";


async function connectDB(retries = 5, delayMs = 3000) {
    const MONGO_URL = process.env.CONNECT_MONGODB;

    if (!MONGO_URL) {
        throw new Error("CONNECT_MONGODB environment variable is missing!");
    }

    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            await mongoose.connect(MONGO_URL);
            console.log("Connected to MongoDB successfully");
            return;
        } catch (error) {
            console.error(`Database connection attempt ${attempt}/${retries} failed: ${error.message}`);
            if (attempt === retries) {
                throw new Error(`Failed to connect to MongoDB after ${retries} attempts: ${error.message}`);
            }
            console.log(`Retrying in ${delayMs / 1000} seconds...`);
            await new Promise((resolve) => setTimeout(resolve, delayMs));
        }
    }
}

function isDbConnected() {
    return mongoose.connection.readyState === 1;
}

export { connectDB, isDbConnected };