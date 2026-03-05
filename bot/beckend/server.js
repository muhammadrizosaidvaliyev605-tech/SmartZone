import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js"; // path to‘gri ekaniga ishonch hosil qil

dotenv.config();

const app = express();
app.use(express.json());

// MongoDB bilan ulanish
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB ulanishi muvaffaqiyatli"))
.catch((err) => console.log("MongoDB xatosi:", err));

// Routes
app.use("/api/v1", productRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server ${PORT}-portda ishlayapti`));
