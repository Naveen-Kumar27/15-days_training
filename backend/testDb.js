import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    try {
      const email = "admin@ziva.com";
      const adminExists = await User.findOne({ email });
      if (adminExists) {
        console.log("Admin user already exists.");
      } else {
        await User.create({
          name: "Ziva Admin",
          email: email,
          password: "admin123",
          role: "admin"
        });
        console.log("DEFAULT ADMIN USER CREATED SUCCESSFULLY!");
      }
      process.exit(0);
    } catch (e) {
      console.error(e);
      process.exit(1);
    }
  });
