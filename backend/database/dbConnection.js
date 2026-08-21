import mongoose from "mongoose";

export const dbConnection = () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("❌ MONGO_URI is missing! Check config.env");
    return;
  }

  mongoose
    .connect(uri, {
      dbName: "RESERVATIONS",
    })
    .then(() => {
      console.log("✔️ Connected to database!");
    })
    .catch((err) => {
      console.log(`❌ Error connecting to database: ${err}`);
    });
};
