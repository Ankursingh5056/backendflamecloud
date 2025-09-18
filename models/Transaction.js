import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    description: { type: String, required: true },
    merchant: { type: String },
    category: {
      type: String,
      enum: ["food", "utilities", "entertainment", "income", "transfer", "other"],
      default: "other",
    },
    amount: { type: Number, required: true },
    type: { type: String, enum: ["income", "expense", "transfer"], required: true },
  },
  { timestamps: true }
);

// Prevent OverwriteModelError in dev with nodemon
const Transaction =
  mongoose.models.Transaction || mongoose.model("Transaction", transactionSchema);

export default Transaction;
