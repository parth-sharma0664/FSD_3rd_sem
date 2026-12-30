# FinTrack – Personal Finance & Expense Management System

> **Take Control of Your Money.**

FinTrack is a full-stack MERN personal finance platform for managing income, expenses, budgets, transactions, and financial analytics.

## Tech Stack
- **Frontend:** React (Vite), JavaScript, Tailwind CSS, React Router DOM, Recharts, Axios, Lucide React
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs, dotenv, Express Validator

## Folder Structure
```
Project/Fintrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Features
- **Authentication:** Register, login, logout, JWT persistence, protected routes, password hashing
- **Dashboard:** Total balance, income, expenses, savings, monthly spending & category charts, recent transactions
- **Transactions:** Full CRUD, income/expense types, categories, payment methods, search, filter, pagination
- **Budgets:** Monthly category-wise limits, consumption tracking, warnings, progress bars
- **Analytics:** Monthly trends, yearly comparisons, category breakdowns, savings analysis, date-range filters
- **Profile & Settings:** Profile update, password change, currency preference

## Environment Variables
Create `.env` files from `.env.example` in both `backend/` and `frontend/`. Never commit `.env` files.

### `backend/.env.example`
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/fintrack
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### `frontend/.env.example`
```env
VITE_API_URL=http://localhost:5000/api
```

## Getting Started
```bash
# Backend
cd backend && npm install && npm run dev

# Frontend
cd frontend && npm install && npm run dev
```
