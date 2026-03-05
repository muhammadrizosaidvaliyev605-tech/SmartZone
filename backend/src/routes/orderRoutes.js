import express from "express";
import Order from "../models/Order.js";

const router = express.Router();

// Create order
router.post("/create-order", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json({ message: "Order created successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all orders (admin)
router.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

export default router;