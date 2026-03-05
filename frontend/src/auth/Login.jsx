// import { useForm } from "react-hook-form";
// import { FaEyeSlash } from "react-icons/fa";
// import { RxEyeOpen } from "react-icons/rx";
// import { axiosInstanse } from "../api/axios";
// import { useCookies } from "react-cookie";
// import { toast, ToastContainer } from "react-toastify";
// import { useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import { useStore } from "../store/zustend";
// import { jwtDecode } from "jwt-decode";

// import "react-toastify/dist/ReactToastify.css";

// export default function Login() {
//   const [openParol, setOpenParol] = useState(false);
//   const [, setCookie] = useCookies(["token"]);
//   const navigate = useNavigate();

//   const setIsLogin = useStore((state) => state.setIsLogin);
//   const setIsRole = useStore((state) => state.setIsRole);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset
//   } = useForm();

//   // LOGIN FUNCTION
//   const loginUser = async (data) => {
//     try {
//       const response = await axiosInstanse.post("/login", data);
  
//       const token = response.data.token;
  
//       setCookie("token", token, {
//         path: "/",
//         maxAge: 60 * 60,
//       });
  
//       const claims = jwtDecode(token);
  
//       setIsLogin(true);
//       setIsRole(claims.role);
  
//       if (claims.role === "admin") navigate("/");
//       else navigate("/home");
  
//       toast.success("Muvaffaqiyatli login qilindi ✅");
//       reset();
//     } catch (err) {
//       console.error(err);
//       toast.error(err?.response?.data?.message || "Login xatosi ❌");
//     }
//   };
  
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-blue-600">
//       <ToastContainer />

//       <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">
//         <h2 className="text-2xl font-semibold text-center mb-6">
//           Login
//         </h2>

//         <form
//           className="flex flex-col gap-6"
//           onSubmit={handleSubmit(loginUser)}
//         >
//           {/* EMAIL */}
//           <label className="relative">
//             <input
//               type="email"
//               placeholder="Email"
//               className="w-full border rounded-md px-4 py-3 outline-none"
//               {...register("email", {
//                 required: "Email bo‘sh bo‘lmasin",
//                 pattern: {
//                   value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
//                   message: "Email noto‘g‘ri formatda"
//                 }
//               })}
//             />
//             {errors.email && (
//               <span className="text-red-500 text-sm absolute -bottom-5">
//                 {errors.email.message}
//               </span>
//             )}
//           </label>

//           {/* PASSWORD */}
//           <label className="relative">
//             <input
//               type={openParol ? "text" : "password"}
//               placeholder="Password"
//               className="w-full border rounded-md px-4 py-3 outline-none"
//               {...register("password", {
//                 required: "Parol bo‘sh bo‘lmasin",
//                 minLength: {
//                   value: 8,
//                   message: "Kamida 8 ta belgi"
//                 },
//                 maxLength: {
//                   value: 16,
//                   message: "Ko‘pi bilan 16 ta belgi"
//                 }
//               })}
//             />

//             {openParol ? (
//               <RxEyeOpen
//                 className="absolute right-3 top-3 cursor-pointer"
//                 onClick={() => setOpenParol(false)}
//               />
//             ) : (
//               <FaEyeSlash
//                 className="absolute right-3 top-3 cursor-pointer"
//                 onClick={() => setOpenParol(true)}
//               />
//             )}

//             {errors.password && (
//               <span className="text-red-500 text-sm absolute -bottom-5">
//                 {errors.password.message}
//               </span>
//             )}
//           </label>

//           <button
//             type="submit"
//             className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition"
//           >
//             Login
//           </button>
//         </form>

//         <p className="text-center text-sm mt-4">
//           Don’t have an account?{" "}
//           <Link to="/signup" className="text-blue-500 font-medium">
//             Signup
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }


import { useForm } from "react-hook-form";
import { FaEyeSlash } from "react-icons/fa";
import { RxEyeOpen } from "react-icons/rx";
import { axiosInstanse } from "../api/axios";
import { useCookies } from "react-cookie";
import { toast, ToastContainer } from "react-toastify";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../store/zustend";
import { jwtDecode } from "jwt-decode";
import { motion, AnimatePresence } from "framer-motion";

import "react-toastify/dist/ReactToastify.css";

export default function Login() {
  const [openParol, setOpenParol] = useState(false);
  const [, setCookie] = useCookies(["token"]);
  const navigate = useNavigate();

  const setIsLogin = useStore((state) => state.setIsLogin);
  const setIsRole = useStore((state) => state.setIsRole);

  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const loginUser = async (data) => {
    try {
      const response = await axiosInstanse.post("/login", data);
      const token = response.data.token;
      setCookie("token", token, { path: "/", maxAge: 60 * 60 });

      const claims = jwtDecode(token);
      setIsLogin(true);
      setIsRole(claims.role);

      if (claims.role === "admin") navigate("/");
      else navigate("/home");

      toast.success("Muvaffaqiyatli login qilindi ✅");
      reset();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Login xatosi ❌");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Creative moving blobs background */}
      <motion.div
        className="absolute w-[150%] h-[150%] top-[-25%] left-[-25%] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-400 rounded-full opacity-60 blur-3xl"
        animate={{
          x: ["-10%", "10%", "-10%"],
          y: ["-10%", "10%", "-10%"],
          scale: [1, 1.2, 1],
          rotate: [0, 360, 0]
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute w-[120%] h-[120%] bottom-[-10%] right-[-10%] bg-gradient-to-r from-green-300 via-yellow-300 to-pink-300 rounded-full opacity-50 blur-2xl"
        animate={{
          x: ["0%", "-15%", "0%"],
          y: ["0%", "15%", "0%"],
          scale: [1, 1.1, 1],
          rotate: [0, -360, 0]
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <ToastContainer />

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 backdrop-blur-md z-10"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-purple-600">
          Login
        </h2>

        <form
          className="flex flex-col gap-6"
          onSubmit={handleSubmit(loginUser)}
        >
          {/* EMAIL */}
          <label className="relative">
            <input
              type="email"
              placeholder="Email"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400 transition-all duration-300"
              {...register("email", {
                required: "Email bo‘sh bo‘lmasin",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Email noto‘g‘ri formatda"
                }
              })}
            />
            <AnimatePresence>
              {errors.email && (
                <motion.span
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-red-500 text-sm absolute -bottom-5"
                >
                  {errors.email.message}
                </motion.span>
              )}
            </AnimatePresence>
          </label>

          {/* PASSWORD */}
          <label className="relative">
            <input
              type={openParol ? "text" : "password"}
              placeholder="Password"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400 transition-all duration-300"
              {...register("password", {
                required: "Parol bo‘sh bo‘lmasin",
                minLength: { value: 8, message: "Kamida 8 ta belgi" },
                maxLength: { value: 16, message: "Ko‘pi bilan 16 ta belgi" }
              })}
            />

            {openParol ? (
              <RxEyeOpen
                className="absolute right-3 top-3 cursor-pointer text-purple-500 hover:text-purple-700 transition"
                onClick={() => setOpenParol(false)}
              />
            ) : (
              <FaEyeSlash
                className="absolute right-3 top-3 cursor-pointer text-purple-500 hover:text-purple-700 transition"
                onClick={() => setOpenParol(true)}
              />
            )}

            <AnimatePresence>
              {errors.password && (
                <motion.span
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-red-500 text-sm absolute -bottom-5"
                >
                  {errors.password.message}
                </motion.span>
              )}
            </AnimatePresence>
          </label>

          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0px 10px 20px rgba(128,0,128,0.3)" }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-xl text-white font-bold bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
          >
            Login
          </motion.button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-700">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-purple-600 font-medium hover:underline">
            Signup
          </Link>
        </p>
      </motion.div>
    </div>
  );
}