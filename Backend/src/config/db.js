import dns from "dns"
dns.setServers(["8.8.8.8"])

import mongoose from "mongoose";
import { config } from "./config.js";

const connectTodb = async() => {
    await mongoose.connect(config.MONGO_URI)
    console.log("Connected to db")
}

export default connectTodb