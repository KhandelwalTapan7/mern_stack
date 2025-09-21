# 📘 MERN Machine Test — Leads Admin

A MERN app that lets an **Admin** login, **manage Agents**, **upload CSV/XLS/XLSX leads**, and **distribute them equally** across 5 agents.  
Built with **MongoDB, Express, React (Vite), Node.js**. Includes JWT authentication and a modern, responsive UI (light/dark mode).

---

## ✨ Features

- 🔑 **JWT Login** (Admin only)
- 👥 **Agents Management**: add/delete agents with name, email, phone, password
- 📂 **Upload** CSV/XLS/XLSX files with leads
- 🔁 **Equal Distribution** across 5 agents (handles remainders sequentially)
- 🗃️ Distributed leads stored in **MongoDB**
- 🔒 Secure API with JWT-protected routes
- 🎨 Modern UI with Tailwind (light/dark mode)

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js, Mongoose, Multer, csv-parse, xlsx, JWT, bcryptjs  
- **Frontend**: React (Vite), TailwindCSS, Context API, Axios  
- **Database**: MongoDB  

---

## ⚙️ Setup Instructions

### 0) Prerequisites
- Node.js v18+ or v20+  
- MongoDB running locally (or Atlas URI)

### 1) Backend
```bash
cd server
cp .env.example .env   # create if missing; see below
npm install
npm run dev
