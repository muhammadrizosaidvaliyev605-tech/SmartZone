// import React, { useState, useEffect } from "react";
// import { Link, Route, Routes, useNavigate } from "react-router-dom";
// import {
//   UserOutlined,
//   VideoCameraOutlined,
//   LogoutOutlined,
// } from "@ant-design/icons";
// import AdminCategory from "./AdminCategory";
// import AdminProduct from "./AdminProduct";
// import UserStats from "./UserStats";
// import { useStore } from "../store/zustend";

// const Admin = () => {
//   const [collapsed, setCollapsed] = useState(false);
//   const navigate = useNavigate();
//   const setIsLogin = useStore((state) => state.setIsLogin);
//   const setIsRole = useStore((state) => state.setIsRole);

//   // Exit funksiyasi
//   const handleExit = () => {
//     localStorage.removeItem("token");
//     setIsLogin(false);
//     setIsRole(null);
//     navigate("/signup");
//   };

//   // User statistikasi
//   const [userCount, setUserCount] = useState(0);
//   useEffect(() => {
//     const count = localStorage.getItem("userCount") || 0;
//     setUserCount(Number(count));
//   }, []);

//   const incrementUserCount = () => {
//     const newCount = userCount + 1;
//     localStorage.setItem("userCount", newCount);
//     setUserCount(newCount);
//   };

//   return (
//     <div className="flex h-screen " >
//       {/* Sidebar */}
//       <div
//         className={`bg-gray-800 text-white flex flex-col ${
//           collapsed ? "w-20" : "w-60"
//         } transition-width duration-300`}
//       >
//         <div
//           className={`h-16 flex items-center justify-center font-bold text-xl ${
//             collapsed ? "text-2xl" : "text-3xl"
//           }`}
//         >
//           {!collapsed ? "Admin" : <UserOutlined />}
//         </div>

//         <nav className="flex-1 mt-4">
//           <ul>
//             <li className="mb-2">
//               <Link
//                 to="/"
//                 className="flex items-center gap-2 px-4 py-2 hover:bg-gray-700 rounded"
//               >
//                 <UserOutlined />
//                 {!collapsed && "Category"}
//               </Link>
//             </li>
//             <li className="mb-2">
//               <Link
//                 to="/product"
//                 className="flex items-center gap-2 px-4 py-2 hover:bg-gray-700 rounded"
//               >
//                 <VideoCameraOutlined />
//                 {!collapsed && "Product"}
//               </Link>
//             </li>
//             <li className="mb-2">
//               <Link
//                 to="/user-stats"
//                 onClick={incrementUserCount}
//                 className="flex items-center gap-2 px-4 py-2 hover:bg-gray-700 rounded"
//               >
//                 <UserOutlined />
//                 {!collapsed && "User Stats"}
//               </Link>
//             </li>
//             <li className="mt-auto mb-4">
//               <button
//                 onClick={handleExit}
//                 className="flex items-center gap-2 px-4 py-2 w-full hover:bg-red-600 rounded bg-red-500 transition"
//               >
//                 <LogoutOutlined />
//                 {!collapsed && "Exit"}
//               </button>
//             </li>
//           </ul>
//         </nav>

//         {/* Collapse Button */}
//         <button
//           onClick={() => setCollapsed(!collapsed)}
//           className="p-3 m-2 bg-gray-700 hover:bg-gray-600 rounded transition"
//         >
//           {collapsed ? "➡️" : "⬅️"}
//         </button>
//       </div>

//       {/* Main Content */}
//       <div
//         className={`flex-1 flex flex-col transition-all duration-300 ${
//           collapsed ? "ml-20" : "ml-60"
//         }`}
//       >
//         {/* Header */}
//         <header className="h-16 bg-gray-100 dark:bg-gray-800 flex items-center px-6 shadow-md">
//           <h1 className="text-xl font-bold text-gray-800 dark:text-white">
//             Admin Panel
//           </h1>
//         </header>

//         {/* Content */}
//         <main className="flex-1 p-6 bg-gray-100 dark:bg-gray-900 overflow-auto">
//           <Routes>
//             <Route path="/" element={<AdminCategory />} />
//             <Route path="/product" element={<AdminProduct />} />
//             <Route path="/user-stats" element={<UserStats />} />
//           </Routes>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Admin;


import React, { useState, useEffect } from "react";
import { Link, Route, Routes, useNavigate } from "react-router-dom";
import {
  UserOutlined,
  VideoCameraOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { FaUserShield, FaChevronLeft, FaChevronRight, FaMoon, FaSun } from "react-icons/fa";
import AdminCategory from "./AdminCategory";
import AdminProduct from "./AdminProduct";
import UserStats from "./UserStats";
import { useStore } from "../store/zustend";

const Admin = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();
  const setIsLogin = useStore((state) => state.setIsLogin);
  const setIsRole = useStore((state) => state.setIsRole);

  // Dark mode localStorage bilan
  useEffect(() => {
    const savedMode = localStorage.getItem("theme");
    if (savedMode === "dark") {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
    setDarkMode(!darkMode);
  };

  const handleExit = () => {
    localStorage.removeItem("token");
    setIsLogin(false);
    setIsRole(null);
    navigate("/signup");
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-black transition-colors duration-300 border-b-2">
      
      {/* Sidebar */}
      <div
        className={`bg-gray-800 dark:bg-gray-900 text-white flex flex-col transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-center gap-2 text-2xl font-bold border-b border-gray-700">
          <FaUserShield />
          {!collapsed && <span>Admin</span>}
        </div>

        {/* Menu */}
        <nav className="flex-1 mt-4 px-2">
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition"
              >
                <UserOutlined />
                {!collapsed && "Category"}
              </Link>
            </li>

            <li>
              <Link
                to="/product"
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition"
              >
                <VideoCameraOutlined />
                {!collapsed && "Product"}
              </Link>
            </li>

            <li>
              <Link
                to="/user-stats"
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded transition"
              >
                <UserOutlined />
                {!collapsed && "User Stats"}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Bottom buttons */}
        <div className="p-3 space-y-3 border-t border-gray-700">

          {/* Dark mode */}
          <button
            onClick={toggleDarkMode}
            className="flex items-center justify-center gap-2 w-full py-2 bg-gray-700 hover:bg-gray-600 rounded transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
            {!collapsed && (darkMode ? "Light Mode" : "Dark Mode")}
          </button>

          {/* Exit */}
          <button
            onClick={handleExit}
            className="flex items-center justify-center gap-2 w-full py-2 bg-red-500 hover:bg-red-600 rounded transition"
          >
            <LogoutOutlined />
            {!collapsed && "Exit"}
          </button>

          {/* Collapse */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center justify-center w-full py-2 bg-gray-700 hover:bg-gray-600 rounded transition"
          >
            {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        
        {/* Header */}
        <header className="h-16 bg-gray-800  dark:bg-black flex items-center px-6 shadow transition-colors duration-300">
          <h1 className="text-xl font-bold text-white dark:text-white">
            Admin Panel
          </h1>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 bg-gray-100 dark:bg-black text-gray-800 dark:text-white transition-colors duration-300 overflow-auto">
          <Routes>
            <Route path="/" element={<AdminCategory />} />
            <Route path="/product" element={<AdminProduct />} />
            <Route path="/user-stats" element={<UserStats />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Admin;