      

import Category from "../models/categoryModel.js";

// CREATE CATEGORY
export const createCategory = async (req, res) => {
  try {
    const {  title, desc } = req.body;
    const newCategory = await Category.create({  title, desc  });

    return res.status(201).json({
      message: "Category yaratildi",
      category: newCategory,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi" });
  }
};

// GET ALL CATEGORIES
export const getAllCategory = async (req, res) => {
  try {
    const allCategory = await Category.find();
    return res.status(200).json({
      message: "Categorylar olindi",
      categories: allCategory,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi" });
  }
};

// UPDATE CATEGORY
export const updateCategory = async (req, res) => {
  try {
    const {  title, desc } = req.body;
    const id = req.params.id;

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      {  title, desc },
      { new: true }
    );

    if (!updatedCategory) {
      return res.status(404).json({ message: "Category topilmadi" });
    }

    return res.status(200).json({
      message: "Category yangilandi",
      category: updatedCategory,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi" });
  }
};

// DELETE CATEGORY
export const deleteCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return res.status(404).json({ message: "Category topilmadi yoki ochirilmadi" });
    }

    return res.status(200).json({ message: "Category ochirildi" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi" });
  }
};
