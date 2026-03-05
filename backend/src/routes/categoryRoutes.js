import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategory,
  updateCategory
} from "../controllers/categoryControllers.js";
import { verifyToken, isAdmin } from "../middlewares/authMiddleware.js";
import Category from "../models/categoryModel.js";

const router = Router();

router.get("/product/category/:title", async (req, res) => {
  const category = await Category.findOne({
    title: req.params.title
  });

  if (!category) {
    return res.status(404).json({ message: "Category topilmadi" });
  }

  const product = await product.find({
    category: category._id
  });

  res.json({ product });
});
// Category routes
router.post("/category", verifyToken, isAdmin, createCategory);
router.get("/category", getAllCategory);
router.put("/category/:id", verifyToken, isAdmin, updateCategory);
router.delete("/category/:id", verifyToken, isAdmin, deleteCategory);

export default router;
