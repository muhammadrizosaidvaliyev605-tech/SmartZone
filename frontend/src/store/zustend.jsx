import { create } from 'zustand';
import { persist } from "zustand/middleware";


export const useStore = create((set) => ({

  isLogin: false,
  setIsLogin: (value) => set({ isLogin: value }),


  isRole: "user",
  setIsRole: (value) => set({ isRole: value }),

  dark: localStorage.getItem("theme") === "dark",

  toggleTheme: () =>
    set((state) => {
      const newTheme = !state.dark;
      localStorage.setItem("theme", newTheme ? "dark" : "light");
      return { dark: newTheme };
    }),
    }),
  )

 
export const useLanguageStore = create((set) => ({
  lang: "uz",
  setLang: (newLang) => set({ lang: newLang }),
}));
  
// export const useCartStore = create((set) => ({
//   cart: [],
//   liked: [], // ✅ Like bosilgan products

//   addToCart: (product) =>
//     set((state) => {
//       const exists = state.cart.find((p) => p._id === product._id);
//       if (exists) {
//         return {
//           cart: state.cart.map((p) =>
//             p._id === product._id ? { ...p, quantity: p.quantity + 1 } : p
//           ),
//         };
//       }
//       return { cart: [...state.cart, { ...product, quantity: 1 }] };
//     }),

//   addLike: (product) =>
//     set((state) => {
//       const exists = state.liked.find((p) => p._id === product._id);
//       if (exists) return state; // agar allaqachon liked bo‘lsa qoldiramiz
//       return { liked: [...state.liked, product] };
//     }),

//   removeFromCart: (_id) =>
//     set((state) => ({
//       cart: state.cart.filter((p) => p._id !== _id),
//     })),

//   clearCart: () => set({ cart: [] }),
// }));




export const useCartStore = create(
  persist(
    (set) => ({
      cart: [],
      liked: [],

      // ADD TO CART
      addToCart: (product) =>
        set((state) => {
          const exists = state.cart.find((p) => p._id === product._id);

          if (exists) {
            return {
              cart: state.cart.map((p) =>
                p._id === product._id
                  ? { ...p, quantity: p.quantity + 1 }
                  : p
              ),
            };
          }

          return {
            cart: [...state.cart, { ...product, quantity: 1 }],
          };
        }),

      // LIKE PRODUCT
      addLike: (product) =>
        set((state) => {
          const exists = state.liked.find((p) => p._id === product._id);
          if (exists) return state;
          return { liked: [...state.liked, product] };
        }),

      // REMOVE LIKE
      removeLike: (_id) =>
        set((state) => ({
          liked: state.liked.filter((p) => p._id !== _id),
        })),

      // REMOVE FROM CART
      removeFromCart: (_id) =>
        set((state) => ({
          cart: state.cart.filter((p) => p._id !== _id),
        })),

      // INCREASE QUANTITY
      increaseQuantity: (_id) =>
        set((state) => ({
          cart: state.cart.map((p) =>
            p._id === _id ? { ...p, quantity: p.quantity + 1 } : p
          ),
        })),

      // DECREASE QUANTITY
      decreaseQuantity: (_id) =>
        set((state) => ({
          cart: state.cart
            .map((p) =>
              p._id === _id ? { ...p, quantity: p.quantity - 1 } : p
            )
            .filter((p) => p.quantity > 0),
        })),

      // CLEAR CART
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "cart-liked-storage", // localStorage key
      getStorage: () => localStorage, // default, ammo ko‘rsatib qo‘ydik
    }
  )
);