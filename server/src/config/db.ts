import dns from "node:dns";
import mongoose from "mongoose";

let isConnected = false;

export async function connectDatabase(uri?: string): Promise<boolean> {
  const mongoUri = (uri ?? process.env.MONGODB_URI ?? "").trim();
  if (!mongoUri) {
    isConnected = false;
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    return true;
  }

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown database error";
    if (mongoUri.startsWith("mongodb+srv://") && message.includes("querySrv")) {
      try {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
        await mongoose.connect(mongoUri, {
          serverSelectionTimeoutMS: 5000,
        });
        isConnected = true;
        return true;
      } catch (retryError) {
        const retryMsg =
          retryError instanceof Error ? retryError.message : "Unknown database error";
        isConnected = false;
        console.warn(`[db] MongoDB unavailable after DNS fallback: ${retryMsg}`);
        return false;
      }
    }
    isConnected = false;
    console.warn(`[db] MongoDB unavailable, continuing with fallback where permitted: ${message}`);
    return false;
  }
}

export function isDatabaseReady(): boolean {
  return isConnected && mongoose.connection.readyState === 1;
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  isConnected = false;
}
