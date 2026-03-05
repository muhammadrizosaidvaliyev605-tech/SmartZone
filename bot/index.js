// require("dotenv").config();
// const TelegramBot = require("node-telegram-bot-api");
// const axios = require("axios");

// const bot = new TelegramBot(process.env.BOT_TOKEN, {
//   polling: true,
// });

// // START
// bot.onText(/\/start/, (msg) => {
//   bot.sendMessage(msg.chat.id, "Kategoriyani tanlang:", {
//     reply_markup: {
//       keyboard: [
//         ["📱 Telefonlar"],
//         ["📲 Planshetlar"],
//         ["📺 Televizorlar"],
//       ],
//       resize_keyboard: true,
//     },
//   });
// });

// // BUTTON BOSILGANDA
// bot.on("message", async (msg) => {
//   const chatId = msg.chat.id;
//   const text = msg.text;

//   let category = "";

//   if (text === "📱 Telefonlar") category = "phones";
//   if (text === "📲 Planshetlar") category = "tablets";
//   if (text === "📺 Televizorlar") category = "tvs";

//   if (!category) return;

//   try {
//     const response = await axios.get(
//       `http://localhost:5000/api/products?category=${category}`
//     );

//     const products = response.data;

//     if (!products.length) {
//       return bot.sendMessage(chatId, "Mahsulot topilmadi ❌");
//     }

//     // 🔥 MAP QILISH
//     const message = products
//       .map(
//         (item, index) =>
//           `${index + 1}) 📦 ${item.title}\n💰 ${item.price}$\n`
//       )
//       .join("\n");

//     bot.sendMessage(chatId, message);

//   } catch (error) {
//     console.log(error.message);
//     bot.sendMessage(chatId, "Backend bilan ulanishda xatolik ❌");
//   }
// });


// bot.on("message", async (msg) => {
//     const chatId = msg.chat.id;
//     const text = msg.text;
  
//     let category = "";
  
//     if (text === "📱 Telefonlar") category = "phones";
//     if (text === "📲 Planshetlar") category = "tablets";
//     if (text === "📺 Televizorlar") category = "tvs";
  
//     if (!category) return;
  
//     try {
//       const response = await axios.get(
//         `http://localhost:5000/api/products?category=${category}`
//       );
  
//       const products = response.data;
  
//       if (!products.length) {
//         return bot.sendMessage(chatId, "Mahsulot topilmadi ❌");
//       }
  
//       // 🔥 HAR BIRINI RASM + TO‘LIQ MA’LUMOT BILAN
//       for (const item of products) {
//         await bot.sendPhoto(chatId, item.img_url, {
//           caption:
//             `📦 ${item.title}\n\n` +
//             `📝 ${item.desc}\n\n` +
//             `💰 Narxi: $${item.price}`,
//           parse_mode: "HTML"
//         });
//       }
  
//     } catch (error) {
//       console.log(error.message);
//       bot.sendMessage(chatId, "Backend bilan ulanishda xatolik ❌");
//     }
//   });
  

// 🔹 IMPORTLAR
// import dotenv from "dotenv";
// import TelegramBot from "node-telegram-bot-api";
// import axios from "axios";
// import Product from "../models/Product.js"; // path to model to‘g‘ri ekanligiga ishonch hosil qil
// import mongoose from "mongoose";

// mongoose.connect("mongodb://127.0.0.1:27017/yourDB", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("MongoDB ulanishi muvaffaqiyatli"))
// .catch((err) => console.log("MongoDB xatosi", err));


// dotenv.config();
// // 🔹 BOTNI ISHGA TUSHIRISH
// const bot = new TelegramBot(process.env.BOT_TOKEN, {
//   polling: true,
// });

// // 🔹 START
// bot.onText(/\/start/, (msg) => {
//   bot.sendMessage(msg.chat.id, "Kategoriyani tanlang:", {
//     reply_markup: {
//       keyboard: [
//         ["📱 Telefonlar"],
//         ["📲 Planshetlar"],
//         ["📺 Televizorlar"],
//       ],
//       resize_keyboard: true,
//     },
//   });
// });

// // 🔹 MESSAGE HANDLER
// bot.on("message", async (msg) => {
//   const chatId = msg.chat.id;
//   const text = msg.text;

//   let category = "";

//   if (text === "📱 Telefonlar") category = "phones";
//   if (text === "📲 Planshetlar") category = "tablets";
//   if (text === "📺 Televizorlar") category = "tvs";

//   if (!category) return;

//   try {
//     const response = await axios.get(
//         `http://localhost:5000/api/v1/product/type/${category}`
//       );

//     const Product = response.data;

//     if (!Product.length) {
//       return bot.sendMessage(chatId, "Mahsulot topilmadi ❌");
//     }

//     for (const item of Product) {
//       const shortDesc =
//         item.desc.length > 200
//           ? item.desc.slice(0, 200) + "..."
//           : item.desc;

//       await bot.sendPhoto(chatId, item.img_url, {
//         caption:
//           `<b>📦 ${item.title}</b>\n\n` +
//           `📝 ${shortDesc}\n\n` +
//           `💰 <b>Narxi:</b> $${item.price}`,
//         parse_mode: "HTML",
//       });
//     }

//   } catch (error) {
//     console.log(error.message);
//     bot.sendMessage(chatId, "Backend bilan ulanishda xatolik ❌");
//   }
// });


// import dotenv from "dotenv";
// import TelegramBot from "node-telegram-bot-api";
// import axios from "axios";

// dotenv.config();

// // 🔹 BOTNI ISHGA TUSHIRISH
// const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

// // 🔹 START
// bot.onText(/\/start/, (msg) => {
//   bot.sendMessage(msg.chat.id, "Kategoriyani tanlang:", {
//     reply_markup: {
//       keyboard: [
//         ["📱 Telefonlar"],
//         ["📲 Planshetlar"],
//         ["📺 Televizorlar"],
//       ],
//       resize_keyboard: true,
//     },
//   });
// });

// // 🔹 MESSAGE HANDLER
// bot.on("message", async (msg) => {
//   const chatId = msg.chat.id;
//   const text = msg.text;

//   // Kategoriyani aniqlash
//   let category = "";
//   if (text === "📱 Noutbuk") category = "laptop";
//   if (text === "📲 Planshetlar") category = "phone";
//   if (text === "📺 Televizorlar") category = "tv";

//   if (!category) return;

//   try {
//     // 🔹 Backend so‘rovi
//     const response = await axios.get(
//       `http://localhost:5000/api/v1/product/type/${category}` // backend URL bilan mos bo‘lsin
//     );

//     const products = response.data.products; // Backend { products: [...] } qaytaradi

//     if (!products || products.length === 0) {
//       return bot.sendMessage(chatId, "Mahsulot topilmadi ❌");
//     }

//     // 🔹 Har bir productni Telegramga yuborish
//     for (const item of products) {
//       const shortDesc =
//         item.desc?.length > 200 ? item.desc.slice(0, 200) + "..." : item.desc;

//       await bot.sendPhoto(chatId, item.img_url, {
//         caption:
//           `<b>📦 ${item.title}</b>\n\n` +
//           `📝 ${shortDesc}\n\n` +
//           `💰 <b>Narxi:</b> $${item.price}`,
//         parse_mode: "HTML",
//       });
//     }

//   } catch (error) {
//     console.log(error.response?.data || error.message);
//     bot.sendMessage(chatId, "Backend bilan ulanishda xatolik ❌");
//   }
// });


import dotenv from "dotenv";
import TelegramBot from "node-telegram-bot-api";
import axios from "axios";

dotenv.config();

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Kategoriyani tanlang:", {
    reply_markup: {
      keyboard: [
        ["📱 Noutbuklar"],
        ["📲 Planshetlar"],
        ["📺 Televizorlar"],
      ],
      resize_keyboard: true,
    },
  });
});

bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  let category = "";
  if (text === "📱 Noutbuklar") category = "laptop";
  if (text === "📲 Planshetlar") category = "phone";
  if (text === "📺 Televizorlar") category = "tv";

  if (!category) return;

  try {
    const response = await axios.get(
      `http://localhost:5000/api/v1/product/type/${category}`
    );

    const products = response.data.products;

    if (!products || products.length === 0) {
      return bot.sendMessage(chatId, "Mahsulot topilmadi ❌");
    }

    for (const item of products) {
      const shortDesc =
        item.desc?.length > 200 ? item.desc.slice(0, 200) + "..." : item.desc;

      await bot.sendPhoto(chatId, item.img_url, {
        caption:
          `<b>📦 ${item.title}</b>\n\n` +
          `📝 ${shortDesc}\n\n` +
          `💰 <b>Narxi:</b> $${item.price}`,
        parse_mode: "HTML",
      });
    }
  } catch (error) {
    console.log(error.response?.data || error.message);
    bot.sendMessage(chatId, "Backend bilan ulanishda xatolik ❌");
  }
});
bot.onText(/\/clear/, async (msg) => {
  const chatId = msg.chat.id;

  try {
      // 50 ta oxirgi xabarni o‘chirish
      for (let i = 0; i < 500; i++) {
          await bot.deleteMessage(chatId, msg.message_id - i);
      }

      bot.sendMessage(chatId, "🧹 Chat tozalandi!");
  } catch (err) {
      console.log(err);
      bot.sendMessage(chatId, "Xabarlarni o‘chirish uchun bot admin bo‘lishi kerak!");
  }
});

