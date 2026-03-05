import React from "react";
import { useLanguageStore } from "../store/zustend"; // store joylashgan path

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguageStore();

  const handleChange = (e) => {
    setLang(e.target.value); // global store ga tilni saqlash
  };

  return (
    <select
      value={lang}
      onChange={handleChange}
      className="px-3 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-white"
    >
      <option value="uz">🇺🇿 O‘zbekcha</option>
      <option value="ru">🇷🇺 Русский</option>
      <option value="en">🇬🇧 English</option>
    </select>
  );
};

export default LanguageSwitcher;
