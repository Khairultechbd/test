import express from "express";
import FoodItem from "../models/FoodItem.js";

const router = express.Router();

// ✅ Add food item
router.post("/", async (req, res) => {
  try {
    const food = new FoodItem(req.body);
    const saved = await food.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get all food items
router.get("/", async (req, res) => {
  try {
    const foods = await FoodItem.find();
    res.json(foods);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update food item
router.put("/:id", async (req, res) => {
  try {
    const updated = await FoodItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete food item
router.delete("/:id", async (req, res) => {
  try {
    await FoodItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Food item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;