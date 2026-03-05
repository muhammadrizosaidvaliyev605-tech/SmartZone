// Cart.jsx
import React from "react";
import { useCartStore } from "../store/zustend";

const Cart = () => {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  removeFromCart: (_id) =>
    set((state) => ({
      cart: state.cart.filter((p) => p._id !== _id),
    }))

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md mt-8 dark:bg-gray-800 text-white">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-white">Savat</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500 text-center">Sizning karzinangiz bo'sh</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item,index) => (
            <div
              key={item.id || index}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg shadow hover:shadow-lg transition-shadow dark:bg-gray-800 text-white"
            >
              <img
                src={item.img_url}
                alt={item.title}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-800 dark:text-white">{item.title}</h3>
                <p className="text-gray-600 mt-1 dark:text-white">{item.price}$</p>
              </div>
              <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors" onClick={() => removeFromCart(item._id)}>O‘chirish</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;