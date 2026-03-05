import Product from "../models/productModels.js";


export const createProduct = async (req, res) => {
  try {
    const { title, desc, price, img_url, type } = req.body;

    // 🔹 Check required fields
    if (!title || !desc || !price || !img_url || !type) {
      return res.status(400).json({ message: "Barcha maydonlarni to‘ldiring!" });
    }

    const newProduct = await Product.create({
      title,
      desc,
      price,
      img_url,
      type,
    });

    res.status(201).json({ message: "Product added", product: newProduct });
  } catch (err) {
    console.log(err); // 🔹 shu logni tekshirish juda muhim
    res.status(500).json({ message: "Server xatosi" });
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
    const { img_url, title, desc, price, type } = req.body;
    const id = req.params.id;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        img_url,
        title,
        desc,
        price,
        type, // 🔥 MUHIM
      },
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
