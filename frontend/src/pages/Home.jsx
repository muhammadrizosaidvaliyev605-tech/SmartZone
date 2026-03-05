// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import ProductCard from "../components/ProductCard";

// const Home = () => {
//   const [products, setProducts] = useState([]);
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/v1/product")
//       .then(res => setProducts(res.data.product))
//       .catch(err => console.log(err));
//   }, []);

//   return (
//     <>
//       {/* 🧱 GRID */}
//       <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 dark:bg-black text-white">
//         {products.map(item => (
//           <ProductCard
//             key={item._id}
//             title={item.title}
//             desc={item.desc}
//             price={item.price}
//             img={item.img_url}
//             onView={() => setSelectedProduct(item)}
//           />
//         ))}
//       </div>

//       {/* 🔥 MODAL */}
//       {selectedProduct && (
//         <div
//           className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
//           onClick={() => setSelectedProduct(null)}
//         >
//           <div
//             className="bg-white p-5 rounded-xl w-[420px] max-h-[90vh] overflow-y-auto"
//             onClick={e => e.stopPropagation()}
//           >
//             <img
//               src={selectedProduct.img_url}
//               alt={selectedProduct.title}
//               className="w-full h-[220px] object-cover rounded-lg"
//             />

//             <h2 className="mt-3 text-lg font-semibold">{selectedProduct.title}</h2>

//             <p className="text-gray-500 mt-2 leading-6">{selectedProduct.desc}</p>

//             <b className="block text-xl mt-2">${selectedProduct.price}</b>

//             <button
//               className="mt-4 w-full py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
//               onClick={() => setSelectedProduct(null)}
//             >
//               Yopish
//             </button>
//           </div>
//           <div className="border-t border-gray-300 dark:border-gray-700 my-10"></div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Home;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import ProductCard from "../components/ProductCard";
// import { useLanguageStore } from "../store/zustend";

// const Home = () => {
//   const [products, setProducts] = useState([]);
//   const [selectedProduct, setSelectedProduct] = useState(null);

//   const lang = useLanguageStore((state) => state.lang); // tilni olamiz

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/v1/product")
//       .then(res => setProducts(res.data.product))
//       .catch(err => console.log(err));
//   }, []);

//   const translateDesc = {
//     "Bu ajoyib televizor": {
//       uz: "Bu ajoyib televizor",
//       ru: "Это отличный телевизор",
//       en: "This is a great TV"
//     }
//   };
  
//   const translateTitle = {
//     "Televizor": {
//       uz: "Televizor",
//       ru: "Телевизор",
//       en: "TV"
//     }
//   };
  

//   return (
//     <>
//       {/* 🧱 GRID */}
//       <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 dark:bg-black text-white">
//       {products.map(item => (
//   <ProductCard
//     key={item._id}
//     title={item.title}
//     desc={item.desc}
//     price={item.price}
//     img={item.img_url}
//     onView={() => setSelectedProduct(item)}
//   />
// ))}
//       </div>

//       {/* 🔥 MODAL */}
//       {selectedProduct && (
//         <div
//           className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
//           onClick={() => setSelectedProduct(null)}
//         >
//           <div
//             className="bg-white p-5 rounded-xl w-[420px] max-h-[90vh] overflow-y-auto"
//             onClick={e => e.stopPropagation()}
//           >
//             <img
//               src={selectedProduct.img_url}
//               alt={
//                 lang === "uz" ? selectedProduct.title :
//                 lang === "ru" ? selectedProduct.title :
//                 selectedProduct.title
//               }
//               className="w-full h-[220px] object-cover rounded-lg"
//             />

//             <h2 className="mt-3 text-lg font-semibold">
//               {lang === "uz" ? selectedProduct.title :
//                lang === "ru" ? selectedProduct.title :
//                selectedProduct.title}
//             </h2>

//             <p className="text-gray-500 mt-2 leading-6">
//               {lang === "uz" ? selectedProduct.desc :
//                lang === "ru" ? selectedProduct.desc :
//                selectedProduct.desc}
//             </p>

//             <b className="block text-xl mt-2">${selectedProduct.price}</b>

//             <button
//               className="mt-4 w-full py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
//               onClick={() => setSelectedProduct(null)}
//             >
//               {lang === "uz" ? "Yopish" :
//                lang === "ru" ? "Закрыть" :
//                "Close"}
//             </button>
//           </div>
//           <div className="border-t border-gray-300 dark:border-gray-700 my-10"></div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Home;



import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useLanguageStore } from "../store/zustend";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/v1/product")
      .then(res => setProducts(res.data.product))
      .catch(err => console.log(err));
  }, []);


  return (
    <>
      {/* 🧱 GRID */}
      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 dark:bg-gray-800 text-white selection-bg-yellow">
        {products.map(item => (
        <ProductCard
        key={item._id}
        title={item.title}
        desc={item.desc}
        price={item.price}
        img={item.img_url}
        onView={() => setSelectedProduct(item)}
        productData={item} // <-- shu qator juda muhim
      />
        ))}
      </div>

      {/* 🔥 MODAL */}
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
              src={selectedProduct.img_url}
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
    </>
  );
};

export default Home;
