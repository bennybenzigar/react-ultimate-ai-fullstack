import mongoose from "mongoose";

export async function connectDatabase(): Promise<void> {
  const mongoUrl = process.env.MONGODB_URI;

  if (!mongoUrl) {
    throw new Error("MONGODB_URI is missing from environment variables");
  }

  await mongoose.connect(mongoUrl, {
    serverSelectionTimeoutMS: 10000,
  });
  console.log("MongoDB Atlas connected sucessfully");
  console.log(`Database: ${mongoose.connection.name}`);
}
