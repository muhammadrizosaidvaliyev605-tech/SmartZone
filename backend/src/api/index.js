import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose";
import cors from "cors";
import routes from "../routes/routes.js";
import orderRoutes from "../models/Order.js";


dotenv.config();
let app = express();

app.use(
    cors({
    origin: "*",
    method:["POST", "GET", "PUT", "DELETE",]
})
);


app.use(express.json());
app.use(routes);
app.use("/api", orderRoutes);

mongoose
   .connect(
    process.env.MONGODB_URL.replace(
    "<db_password>",
    process.env.MONGODB_PASSWORD
 )
)
.then(() => {
    console.log("Mongodb ulandi");
})
.catch((err) => {
    console.log(`mongodb db ulanmadi: ${err}`);
});

const bot = new Telegraf(process.env.BOT_TOKEN);
bot.start((ctx) => ctx.reply("Salom! Bot ishlayapti!"));
bot.launch();

// Frontend serve
app.use(express.static(path.join(__dirname, "public")));
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

let PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Create run server ${PORT}`);
})