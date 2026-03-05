// import mongoose from "mongoose";

// const ProductSchema = new mongoose.Schema(
//   {
//     img_url: {
//       type: String,
//       required: true,
//       trim: true
//     },
//     title: {
//       type: String,
//       required: true,
//       trim: true
//     },
//     desc: {
//       type: String,
//       required: true,
//       trim: true
//     },
//     price: {
//       type: String,
//       required: true,
//       trim: true
//     }
//   },
//   { timestamps: true }
// );

// const Product = mongoose.model("Product", ProductSchema);
// export default Product;

import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  title: { type: String,uz:String, ru:String, required: true },
  desc: { type: String,uz:String, ru:String, required: true },
  price: { type: Number, required: true },
  img_url: { type: String, required: true },
  type: { type: String, required: true }, // tv / phone / laptop
});

const Product = mongoose.model("Product", ProductSchema);
export default Product;
