// Header.jsx
import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { FaRegSun, FaMoon } from "react-icons/fa6";
import { useStore } from "../store/zustend";

const Header = ({ data = [] }) => {
  const navigate = useNavigate();
  const { dark, toggleTheme, setIsLogin, setIsRole } = useStore();
  const [query, setQuery] = useState("");
  const location = useLocation();

  const filteredData = Array.isArray(data)
    ? data.filter((item) =>
        item.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleExit = () => {
    setIsLogin(false);
    setIsRole(null);
    navigate("/signup");
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Noutbuk", path: "/noutbuk" },
    { name: "Planshetlar", path: "/planshetlar" },
    { name: "Televizor", path: "/televizor" },
    { name: "Sevimlilar", path: "/card" },
    { name: "Karzina", path: "/cart" },
  ];

  return (
    <header
      className={`sticky top-0 z-[1000] h-[70px] flex items-center justify-between px-8 md:px-10
        bg-blue-500/80 backdrop-blur-md text-white shadow-lg
        transition-colors duration-300 dark:bg-gray-800/80`}
    >
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wide hover:scale-105 transition-transform duration-300">
        🛒 SmartZone
      </div>

      {/* Search */}
      <div className="relative w-full max-w-md">
        {query && filteredData.length > 0 && (
          <ul className="absolute mt-2 w-full bg-white text-black rounded-xl shadow-lg z-50 max-h-60 overflow-auto">
            {filteredData.map((item, index) => (
              <li
                key={index}
                className="px-4 py-2 hover:bg-purple-100 cursor-pointer transition-all duration-300"
                onClick={() => setQuery(item.title)}
              >
                {item.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-6">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`relative group font-medium transition-all duration-300
              ${location.pathname === item.path ? "text-yellow-300" : "text-white"}`}
          >
            {/* Text hover animation */}
            <span className="inline-block transform transition-transform duration-300
              group-hover:-translate-y-1 group-hover:scale-105">
              {item.name}
            </span>
            {/* Underline animation */}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-300 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="text-xl ml-4 hover:scale-125 transition-transform duration-300"
        >
          {dark ? <FaRegSun /> : <FaMoon />}
        </button>

        {/* Telegram bot */}
        <a
          href="https://t.me/MySmartZonebot"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-3 hover:text-yellow-300 transition-colors duration-300"
        >
          🤖 Botda ko‘rish
        </a>

        {/* Exit */}
        <button
          onClick={handleExit}
          className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded font-medium
            transition-transform duration-200 hover:scale-105 active:scale-95 ml-3"
        >
          Exit
        </button>
      </nav>
    </header>
  );
};

export default Header;