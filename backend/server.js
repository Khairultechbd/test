import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import MenuItem from "./models/MenuItem.js";

dotenv.config();
const app = express();

// ✅ Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ✅ Routes
app.get("/", (req, res) => {
  res.send("BUBT Cafeteria Backend is Running 🚀");
});

app.post("/api/menu", async (req, res) => {
  try {
    const newItem = new MenuItem(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: "Error saving item", error });
  }
});

app.get("/api/menu", async (req, res) => {
  const items = await MenuItem.find();
  res.json(items);
});

// ✅ Start Server
const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});