import dotenv from "dotenv";
dotenv.config()

if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI not defined in env varisbles")
}

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET not defined in env varisbles")
}

if (!process.env.GOOGLE_CLIENT_ID) {
    throw new Error("Google client id is not defined in env variables")
}

export const config = {
    MONGO_URI: process.env.MONGO_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL,
    IMAGE_KIT_KEY: process.env.IMAGE_KIT_KEY
}