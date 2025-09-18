import express from "express";
import multer from "multer";
import {
  parseStatement,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Upload + AI parse
router.post("/upload", upload.single("file"), parseStatement);

// CRUD
router.get("/", getTransactions);
router.put("/:id", updateTransaction);
router.delete("/:id", deleteTransaction);

export default router;
