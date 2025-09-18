import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import transactionRoutes from "./routes/transactionRoutes.js";

dotenv.config();
const app = express();

// app.use(cors());
app.use(cors({
  origin: process.env.VITE_API_URL // Replace with your frontend URL
}));
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Routes
app.use("/api/transactions", transactionRoutes);

app.get("/test" ,(req,res)=>{
  res.send("Api is working")
})

const PORT = process.env.PORT || 5000;
console.log("✅ Gemini Key Loaded:", process.env.GEMINI_API_KEY ? "Yes" : "No");

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
