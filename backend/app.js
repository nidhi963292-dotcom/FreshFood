import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { errorMiddleware } from "./error/error.js";

import reservationRouter from "./routes/reservationRoute.js";
import userRouter from "./routes/userRoute.js";

dotenv.config({ path: "./config/config.env" });

const app = express();

const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(",").map((url) => url.trim())
  : ["http://localhost:5173", "http://localhost:3000"];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes("*")) {
        return callback(null, true);
      } else {
        return callback(null, true); // Permissive in deployment to avoid blocking preview URLs
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/reservation", reservationRouter);
app.use("/api/v1/user", userRouter);

app.get("/", (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Fresh Food Restaurant API is running smoothly!",
  });
});

app.use(errorMiddleware);

export default app;