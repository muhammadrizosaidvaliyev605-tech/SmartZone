import React from "react";
import { useCartStore } from "../store/zustend";
import { motion, AnimatePresence } from "framer-motion";

const Card = () => {
  const liked = useCartStore((state) => state.liked);
  const removeLike = useCartStore((state) => state.removeLike);

  if (liked.length === 0)
    return (
      <p className="text-center mt-20 text-gray-500 dark:text-gray-400 text-lg">
        Sevimli mahsulot yo‘q
      </p>
    );

  return (
    <div className="p-5 max-w-4xl mx-auto bg-black rounded-lg">
      <h2 className="text-2xl font-bold mb-5 text-white">Sevimlilar</h2>

      <div className="space-y-4">
        <AnimatePresence>
          {liked.map((item, index) => (
            <motion.div
              key={item._id || index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex items-center justify-between p-4 border rounded-xl
                bg-white dark:bg-gray-900 text-black dark:text-white shadow hover:shadow-lg
                transition-all duration-300"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.img_url}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-semibold dark:text-white">{item.title}</h3>
                  <p className="text-gray-500 dark:text-white">${item.price}</p>
                </div>
              </div>

              <button
                onClick={() => removeLike(item._id)}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded 
                  hover:bg-red-600 transition-colors duration-300 active:scale-95"
              >
                O‘chirish
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Card;