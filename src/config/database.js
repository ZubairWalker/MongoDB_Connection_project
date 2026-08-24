import mongoose from "mongoose";


async function connectDB() {
    const MONGO_URL = process.env.CONNECT_MONGODB;
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected TO MONGO_DB");
  } catch (error) {
    console.log("Not Connected, something bad happened:", error.message);
  }
}

function isDbConnected() {
    if(mongoose.connection.readyState === 1) {
        return true
    } else {
        return false
    }
}

export {connectDB, isDbConnected}