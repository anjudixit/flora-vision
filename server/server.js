import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import paymentRoutes from "./routes/payment.js";
import orderRoutes from "./routes/order.js";


dotenv.config();

const app = express();

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no Origin header (like mobile apps or curl)
    if (!origin) return callback(null, true);

    const allowedOrigins = [
      "http://localhost:5173",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://localhost:5175",
      "https://flora-vision.onrender.com",
      "https://flora-vision-frontend.onrender.com",
      "https://flora-vision.vercel.app",
      "https://flora-vision-backend.onrender.com",
      // wildcard support for render subdomains
      "https://*.onrender.com",
    ];

    // Exact match
    if (allowedOrigins.includes(origin)) return callback(null, true);

    // Very small wildcard support: https://*.onrender.com
    if (
      origin.startsWith("https://") &&
      origin.endsWith(".onrender.com")
    ) {
      return callback(null, true);
    }

    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
// Ensure preflight gets CORS headers
// (Express path patterns for `*` can break router parsing in some environments)
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return cors(corsOptions)(req, res, next);
  }
  return next();
});






app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});