# 💸 FlameCloud Finance Tracker

A full-stack **Finance Tracker** application that allows users to upload bank statements, automatically parse transactions using **Google Gemini AI**, and visualize their income, expenses, and balance with charts.

---

## 🚀 Features

- 🔑 **AI-powered Statement Parsing** → Upload a bank statement (`.txt`, `.csv`, `.pdf`) and Gemini extracts structured transactions.
- 📊 **Transaction Management**
  - Add, View, Update, Delete transactions
  - Categories: food, utilities, entertainment, income, transfer, other
- 💵 **Summary Dashboard**
  - Total income
  - Total expenses
  - Net balance
- 📈 **Data Visualization**
  - Pie chart for spending by category
  - Transaction history table
- ⚡ **Modern Stack**
  - Backend: **Node.js, Express, MongoDB**
  - AI: **Google Generative AI (Gemini)**
  - Frontend: **React, Axios, Recharts, Tailwind**

---
## 📂 Project Structure
backend/
 ┣ config/
 ┃ ┗ ai.js                  # Gemini AI setup
 ┣ controllers/
 ┃ ┗ transactionController.js
 ┣ models/
 ┃ ┗ Transaction.js
 ┣ routes/
 ┃ ┗ transactionRoutes.js
 ┣ uploads/                 # Temp folder for uploaded files
 ┣ server.js                # Express app entry point
 ┗ .env                     # (ignored in Git, contains secrets)

frontend/
 ┣ src/
 ┃ ┣ components/
 ┃ ┃ ┣ FileUpload.jsx         # Upload form
 ┃ ┃ ┣ TransactionTable.jsx   # Transactions list
 ┃ ┃ ┣ SummaryCards.jsx       # Income/Expense/Balance summary
 ┃ ┃ ┗ Charts.jsx             # Pie chart
 ┃ ┣ pages/
 ┃ ┃ ┗ Dashboard.jsx          # Main dashboard page
 ┃ ┣ api.js                   # Axios API setup
 ┃ ┣ App.jsx
 ┃ ┗ main.jsx
 ┣ public/
 ┣ .env                       # (ignored, contains API URL)
 ┣ package.json
 ┗ vite.config.js

frontend github repo.. -> https://github.com/Ankursingh5056/flameCloudProject
project explanation  https://drive.google.com/file/d/1Wpbc0-IOr4Dsojh90xEeyJGV_LLM_deS/view?usp=sharing


