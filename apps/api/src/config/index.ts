import dotenv from "dotenv";

dotenv.config();

export const config = {
  // Server
  PORT: parseInt(process.env.API_PORT || "3001", 10),
  HOST: process.env.API_HOST || "localhost",
  NODE_ENV: process.env.NODE_ENV || "development",

  // JWT
  JWT_SECRET: process.env.JWT_SECRET || "your-secret-key",
  JWT_EXPIRY: process.env.JWT_EXPIRY || "7d",

  // CORS
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:3000",

  // Database
  DATABASE_URL: process.env.DATABASE_URL,

  // File Upload
  UPLOAD_DIR: process.env.UPLOAD_DIR || "./uploads",
  MAX_FILE_SIZE: parseInt(process.env.MAX_FILE_SIZE || "10485760", 10),
};

export default config;