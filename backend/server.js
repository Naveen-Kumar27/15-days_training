import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import fs from "fs";

import connectDB from "./config/db.js";
import { configureCloudinary } from "./config/cloudinary.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

// Routes imports
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security setup
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again after 15 minutes"
});
app.use("/api", limiter);

// Standard Middlewares
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000"],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve uploads folder statically
const __dirname = path.resolve();
if (!fs.existsSync(path.join(__dirname, "uploads"))) {
  fs.mkdirSync(path.join(__dirname, "uploads"));
}
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect database and external components
connectDB();
configureCloudinary();

// API Endpoint routes mapping
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/shop", cartRoutes); // matches cart/wishlist
app.use("/api/orders", orderRoutes); // orders, coupons, reviews
app.use("/api/content", blogRoutes); // blogs, contact, newsletter

// Root route
app.get("/", (req, res) => {
  res.send("Ziva Cosmetics API server running...");
});

// Fallback Error Middlewares
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server executing in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});
