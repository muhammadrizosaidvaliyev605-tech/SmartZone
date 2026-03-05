import Product from "../models/productModels.js";


export const createProduct = async (req, res) => {
  try {
    const {name,surname,email,password } = req.body;

    if ( !name,!surname,!email,!password) {
      return res.status(400).json({ message: "Barcha maydonlar majburiy" });
    }

    const newProduct = await Product.create({name,surname,email,password });

    return res.status(201).json({
      message: "Product yaratildi",
      product: newProduct,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi", error: err.message });
  }
};


// GET ALL PRODUCTS
export const getAllProduct = async (req, res) => {
  try {
    const allProduct = await Product.find();

    return res.status(200).json({
      message: "Productlar olindi",
      product: allProduct,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi" });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const {name,surname,email,password } = req.body;
    const id = req.params.id;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {name,surname,email,password },
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product topilmadi" });
    }

    return res.status(200).json({
      message: "Product yangilandi",
      product: updatedProduct,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi" });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res
        .status(404)
        .json({ message: "Product topilmadi yoki o‘chirilmadi" });
    }

    return res.status(200).json({ message: "Product o‘chirildi" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server xatosi" });
  }
};
