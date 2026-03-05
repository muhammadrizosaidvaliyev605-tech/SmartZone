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

// export default function SignUp() {
//   const [openParol, setOpenParol] = useState(false);
//   const [confirmOpenParol, setConfirmOpenParol] = useState(false);

//   const [, setCookie] = useCookies(["token"]);
//   const navigate = useNavigate();

//   const setIsLogin = useStore((state) => state.setIsLogin);
//   const setIsRole = useStore((state) => state.setIsRole);

//   const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();

//   const createUser = async (data) => {
//     try {
//       const response = await axiosInstanse.post("/signup", data);

//       console.log(response)
//       const token = response.data.token;
//       setCookie("token", token, { path: "/", maxAge: 3600 });

//       const claims = jwtDecode(token);
//       setIsLogin(true);
//       setIsRole(claims.role);

//       if (claims.role === "admin") navigate("/admin");
//       else if (claims.role === "user") navigate("/home");
//       else navigate("/");

//       reset();
//       toast.success("Ro‘yxatdan muvaffaqiyatli o‘tdingiz");
//     } catch (err) {
//       console.log(err);
//       toast.error(err?.response?.data?.message || "Xatolik yuz berdi");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-blue-600">
//       <ToastContainer />
//       <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">
//         <h2 className="text-2xl font-semibold text-center mb-6">Sign Up</h2>

//         <form className="flex flex-col gap-5" onSubmit={handleSubmit(createUser)}>
//           {/* NAME */}
//           <label className="relative">
//             <input
//               {...register("name", { required: "Bosh joy qolmasin" })}
//               type="text"
//               placeholder="Name"
//               className="w-full border rounded-md px-4 py-3"
//             />
//             {errors.name && <span className="text-red-500 absolute -bottom-5 text-sm">{errors.name.message}</span>}
//           </label>

//           {/* SURNAME */}
//           <label className="relative">
//             <input
//               {...register("surname", { required: "Bosh joy qolmasin" })}
//               type="text"
//               placeholder="Surname"
//               className="w-full border rounded-md px-4 py-3"
//             />
//             {errors.surname && <span className="text-red-500 absolute -bottom-5 text-sm">{errors.surname.message}</span>}
//           </label>

//           {/* EMAIL */}
//           <label className="relative">
//             <input
//               {...register("email", {
//                 required: "Bosh joy qolmasin",
//                 pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email formati noto‘g‘ri" }
//               })}
//               type="text"
//               placeholder="Email"
//               className="w-full border rounded-md px-4 py-3"
//             />
//             {errors.email && <span className="text-red-500 absolute -bottom-5 text-sm">{errors.email.message}</span>}
//           </label>

//           {/* PASSWORD */}
//           <label className="relative">
//             <input
//               {...register("password", {
//                 required: "Bosh joy qolmasin",
//                 minLength: { value: 8, message: "Kamida 8 ta belgi" },
//                 maxLength: { value: 16, message: "Ko‘pi bilan 16 ta belgi" },
//               })}
//               type={openParol ? "text" : "password"}
//               placeholder="Password"
//               className="w-full border rounded-md px-4 py-3"
//             />
//             {openParol ? (
//               <RxEyeOpen className="absolute right-3 top-3 cursor-pointer" onClick={() => setOpenParol(false)} />
//             ) : (
//               <FaEyeSlash className="absolute right-3 top-3 cursor-pointer" onClick={() => setOpenParol(true)} />
//             )}
//           </label>

//           {/* CONFIRM PASSWORD */}
//           <label className="relative">
//             <input
//               {...register("confirm_password", {
//                 required: "Bosh joy qolmasin",
//                 validate: (value) => value === watch("password") || "Parollar bir xil emas",
//               })}
//               type={confirmOpenParol ? "text" : "password"}
//               placeholder="Confirm password"
//               className="w-full border rounded-md px-4 py-3"
//             />
//             {confirmOpenParol ? (
//               <RxEyeOpen className="absolute right-3 top-3 cursor-pointer" onClick={() => setConfirmOpenParol(false)} />
//             ) : (
//               <FaEyeSlash className="absolute right-3 top-3 cursor-pointer" onClick={() => setConfirmOpenParol(true)} />
//             )}
//             {errors.confirm_password && (
//               <span className="text-red-500 absolute -bottom-5 text-sm">{errors.confirm_password.message}</span>
//             )}
//           </label>

//           <button className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700">
//             Sign Up
//           </button>
//         </form>

//         <p className="text-center text-sm mt-4">
//           Already have account?{" "}
//           <Link to="/login" className="text-blue-500 font-medium">
//             Login
//           </Link>
//         </p>

//         {/* <div className="flex items-center my-6">
//           <div className="flex-1 h-px bg-gray-300" />
//           <span className="px-3 text-sm text-gray-500">or</span>
//           <div className="flex-1 h-px bg-gray-300" />
//         </div> */}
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

export default function SignUp() {
  const [openParol, setOpenParol] = useState(false);
  const [confirmOpenParol, setConfirmOpenParol] = useState(false);

  const [, setCookie] = useCookies(["token"]);
  const navigate = useNavigate();

  const setIsLogin = useStore((state) => state.setIsLogin);
  const setIsRole = useStore((state) => state.setIsRole);

  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm();

  const createUser = async (data) => {
    try {
      const response = await axiosInstanse.post("/signup", data);
      const token = response.data.token;
      setCookie("token", token, { path: "/", maxAge: 3600 });

      const claims = jwtDecode(token);
      setIsLogin(true);
      setIsRole(claims.role);

      if (claims.role === "admin") navigate("/admin");
      else if (claims.role === "user") navigate("/home");
      else navigate("/");

      reset();
      toast.success("Ro‘yxatdan muvaffaqiyatli o‘tdingiz ✅");
    } catch (err) {
      console.log(err);
      toast.error(err?.response?.data?.message || "Xatolik yuz berdi ❌");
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
          Sign Up
        </h2>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit(createUser)}>
          {/* NAME */}
          <label className="relative">
            <input
              {...register("name", { required: "Bosh joy qolmasin" })}
              type="text"
              placeholder="Name"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400 transition-all duration-300"
            />
            <AnimatePresence>
              {errors.name && (
                <motion.span
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-red-500 absolute -bottom-5 text-sm"
                >
                  {errors.name.message}
                </motion.span>
              )}
            </AnimatePresence>
          </label>

          {/* SURNAME */}
          <label className="relative">
            <input
              {...register("surname", { required: "Bosh joy qolmasin" })}
              type="text"
              placeholder="Surname"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400 transition-all duration-300"
            />
            <AnimatePresence>
              {errors.surname && (
                <motion.span
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-red-500 absolute -bottom-5 text-sm"
                >
                  {errors.surname.message}
                </motion.span>
              )}
            </AnimatePresence>
          </label>

          {/* EMAIL */}
          <label className="relative">
            <input
              {...register("email", {
                required: "Bosh joy qolmasin",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Email formati noto‘g‘ri" }
              })}
              type="text"
              placeholder="Email"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400 transition-all duration-300"
            />
            <AnimatePresence>
              {errors.email && (
                <motion.span
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-red-500 absolute -bottom-5 text-sm"
                >
                  {errors.email.message}
                </motion.span>
              )}
            </AnimatePresence>
          </label>

          {/* PASSWORD */}
          <label className="relative">
            <input
              {...register("password", {
                required: "Bosh joy qolmasin",
                minLength: { value: 8, message: "Kamida 8 ta belgi" },
                maxLength: { value: 16, message: "Ko‘pi bilan 16 ta belgi" },
              })}
              type={openParol ? "text" : "password"}
              placeholder="Password"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400 transition-all duration-300"
            />
            {openParol ? (
              <RxEyeOpen className="absolute right-3 top-3 cursor-pointer text-purple-500 hover:text-purple-700 transition" onClick={() => setOpenParol(false)} />
            ) : (
              <FaEyeSlash className="absolute right-3 top-3 cursor-pointer text-purple-500 hover:text-purple-700 transition" onClick={() => setOpenParol(true)} />
            )}
          </label>

          {/* CONFIRM PASSWORD */}
          <label className="relative">
            <input
              {...register("confirm_password", {
                required: "Bosh joy qolmasin",
                validate: (value) => value === watch("password") || "Parollar bir xil emas",
              })}
              type={confirmOpenParol ? "text" : "password"}
              placeholder="Confirm password"
              className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400 transition-all duration-300"
            />
            {confirmOpenParol ? (
              <RxEyeOpen className="absolute right-3 top-3 cursor-pointer text-purple-500 hover:text-purple-700 transition" onClick={() => setConfirmOpenParol(false)} />
            ) : (
              <FaEyeSlash className="absolute right-3 top-3 cursor-pointer text-purple-500 hover:text-purple-700 transition" onClick={() => setConfirmOpenParol(true)} />
            )}
            <AnimatePresence>
              {errors.confirm_password && (
                <motion.span
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-red-500 absolute -bottom-5 text-sm"
                >
                  {errors.confirm_password.message}
                </motion.span>
              )}
            </AnimatePresence>
          </label>

          {/* SIGNUP BUTTON */}
          <motion.button
            whileHover={{ scale: 1.08, boxShadow: "0px 10px 20px rgba(128,0,128,0.3)" }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-xl text-white font-bold bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300"
          >
            Sign Up
          </motion.button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-700">
          Already have account?{" "}
          <Link to="/login" className="text-purple-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}