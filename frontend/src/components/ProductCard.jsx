import React from "react";
import { AiOutlineEye } from "react-icons/ai";
import { CiHeart } from "react-icons/ci";
import { useCartStore } from "../store/zustend";
import { motion } from "framer-motion";

const ProductCard = ({ productData, onView }) => {
  const addToCart = useCartStore((state) => state.addToCart);
  const liked = useCartStore((state) => state.liked);
  const addLike = useCartStore((state) => state.addLike);

  const isLiked = liked.find((p) => p._id === productData?._id);

  const handleLike = () => {
    if (!productData) return;
    addLike(productData);
  };

  // const handleAddToCart = () => {
  //   if (!productData) return;
  //   addToCart(productData);
  // };

  const handleAddToCart = () => {
    addToCart(productData);
  };

  return (
    <motion.div
      className="relative flex flex-col p-4 rounded-2xl min-h-[420px]
      bg-white text-black border border-gray-200 shadow-lg
      dark:bg-black dark:text-white dark:border-gray-700 cursor-pointer"
      initial={{ opacity: 0, y: 30, rotateY: -10 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      viewport={{ once: true }}
      whileHover={{
        scale: 1.06,
        rotateY: 5,
        rotateX: 3,
        boxShadow: "0px 25px 40px rgba(0,0,0,0.3)",
      }}
      transition={{ duration: 0.5 }}
    >
      {/* IMAGE */}
      <div className="w-full h-52 mb-3 rounded-xl overflow-hidden relative">
        <img
          src={productData?.img_url}
          alt={productData?.title}
          className="w-full h-full object-cover rounded-xl"
        />

        {/* LIKE */}
        <button
          onClick={handleLike}
          className={`absolute top-2 right-2 rounded-full p-1.5 shadow-lg
          ${
            isLiked
              ? "bg-red-500 text-white"
              : "bg-white dark:bg-gray-800 text-black dark:text-white"
          }`}
        >
          <CiHeart size={20} />
        </button>
      </div>

      {/* TITLE */}
      <h3 className="text-lg font-bold mb-1 line-clamp-1">
        {productData?.title}
      </h3>

      {/* DESC */}
      <p className="text-sm text-gray-600 line-clamp-2 mb-3 dark:text-gray-300">
        {productData?.desc}
      </p>

      {/* PRICE */}
      <p className="font-bold text-lg mt-auto">${productData?.price}</p>

      {/* ADD TO CART */}
      <div className="flex items-center gap-2 mt-3">
        <button
          onClick={handleAddToCart}
          className="mt-2 bg-green-500 text-white py-1 px-3 rounded-lg transform transition-transform duration-200 active:scale-95"
        >
          Savatcha
        </button>

  
      </div>

      {/* VIEW */}
      <button
        onClick={onView}
        className="absolute bottom-4 right-4 w-9 h-9 rounded-lg
        bg-blue-500 text-white flex items-center justify-center
        hover:bg-blue-600 transition"
      >
        <AiOutlineEye size={18} />
      </button>
    </motion.div>
  );
};

export default ProductCard;
