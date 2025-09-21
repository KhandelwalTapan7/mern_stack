import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI missing");
  await mongoose.connect(uri, { dbName: process.env.MONGO_DB || "mern_machine_test" });
  console.log("MongoDB connected");
};
