
import dns from "node:dns";
import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config({ path: "./.env" });

// Force Node.js to use Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

connectDB();
