import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import axios from "axios";
// import LanguageSwitcher from "../components/LanguageSwitcher";

const Planshetlar = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchPlanshetlar = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/v1/product");
        const planshetProducts = res.data.product.filter(
          (item) => item.type?.toLowerCase() === "phone"
        );
        setProducts(planshetProducts);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlanshetlar();
  }, []);

  return (
    <div className="min-h-[80vh] p-8 bg-gray-100 dark:bg-gray-900 selection-bg-yellow">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">
         Planshetlar
      </h1>

      {loading ? (
        <p className="text-center text-gray-600 dark:text-gray-300">
          ⏳ Yuklanmoqda...
        </p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-600 dark:text-gray-300">
          ❌ Planshetlar topilmadi
        </p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((item) => (
            <ProductCard
              key={item._id}
              productData={item}
              price={item.price}
              img={item.img_url}
              onView={() => setSelectedProduct(item)}
            />
          ))}
        </div>
      )}

      {/* MODAL */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white dark:bg-gray-800 p-6 rounded-xl w-[400px] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
              {selectedProduct.title}
            </h2>
            <img
              src={`http://localhost:5000/${selectedProduct.img_url}`}
              alt={selectedProduct.title}
              className="w-full h-52 object-cover rounded mb-4"
            />
            <p className="text-gray-600 dark:text-gray-300 mb-3">
              {selectedProduct.desc}
            </p>
            <h3 className="font-semibold text-lg mb-4">
              💰 Narxi: {selectedProduct.price} so'm
            </h3>
            <button
              onClick={() => setSelectedProduct(null)}
              className="w-full py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
            >
              ❌ Yopish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Planshetlar;
