import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getAllProduct,
  updateProduct,
} from "../controllers/productControllers.js";
import { verifyToken, isAdmin } from "../middlewares/authMiddleware.js";
import Product from '../models/productModels.js'
const router = Router();


// Product routes
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find(); // category yo‘q
    res.json(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server xatosi" });
  }
});

router.get("/product/type/:type", async (req, res) => {
  try {
    const products = await Product.find({ type: req.params.type });
    res.json({ products });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server xatosi" });
  }
});
router.get("/products", async (req, res) => {
  const { search, minPrice, maxPrice, category, sort } = req.query;

  let query = {};

  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  if (category) {
    query.category = category;
  }

  if (minPrice && maxPrice) {
    query.price = { $gte: minPrice, $lte: maxPrice };
  }

  let sortOption = {};
  if (sort === "low") sortOption.price = 1;
  if (sort === "high") sortOption.price = -1;
  if (sort === "new") sortOption.createdAt = -1;

  const products = await Product.find(query).sort(sortOption);
  res.json(products);
});



router.post("/product", verifyToken, createProduct);
router.get("/product", getAllProduct);
router.put("/product/:id", verifyToken, isAdmin, updateProduct);
router.delete("/product/:id", verifyToken, isAdmin, deleteProduct);

export default router;
