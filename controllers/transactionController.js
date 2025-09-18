import fs from "fs";
import Transaction from "../models/Transaction.js";
import model from "../config/ai.js";

// 📌 Upload & Parse Bank Statement
export const parseStatement = async (req, res) => {
  try {
    const fileContent = fs.readFileSync(req.file.path, "utf8");

    const prompt = `
      You are a financial data extractor. 
      Extract transactions from this bank statement and return ONLY valid JSON array.
      Each transaction must have fields:
      - date (YYYY-MM-DD)
      - description
      - merchant
      - category (food, utilities, entertainment, income, transfer, other)
      - amount (number)
      - type (income, expense, transfer)

      Do NOT include explanations, only output pure JSON.
      
      Statement:
      ${fileContent}
    `;

    // Call Gemini
    const result = await model.generateContent(prompt);
    let aiText = result.response.text().trim();

    // Clean Gemini’s output (remove ```json ... ```)
    aiText = aiText.replace(/```json/gi, "").replace(/```/g, "").trim();

    let transactions;
    try {
      transactions = JSON.parse(aiText);
    } catch (err) {
      console.error("❌ JSON Parsing Failed:", aiText);
      return res.status(500).json({
        success: false,
        message: "AI did not return valid JSON",
        raw: aiText,
      });
    }

    // Ensure proper date objects
    transactions = transactions.map((tx) => ({
      ...tx,
      date: new Date(tx.date),
    }));

    const saved = await Transaction.insertMany(transactions);
    res.json({ success: true, data: saved });
  } catch (error) {
    console.error("AI Parsing Error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to parse statement",
      error: error.message,
    });
  }
};

// 📌 Get all transactions
export const getTransactions = async (req, res) => {
  try {
    const data = await Transaction.find().sort({ date: -1 });
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 📌 Update transaction
export const updateTransaction = async (req, res) => {
  try {
    const updated = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Delete transaction
export const deleteTransaction = async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Transaction deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
