# Approval Workflow System

A full-stack web application designed for managing request approvals. The system consists of a robust Node.js/Express backend and a modern React frontend. It provides role-based access control where "Users" can create requests and "Managers" can approve or reject them.

## 🚀 Features

* **Role-Based Access Control (RBAC):** Distinct views and permissions for `User` and `Manager` roles.
* **Authentication & Authorization:** Secure JWT-based login and registration.
* **Request Management Workflow:** Track request statuses from creation (Pending) to resolution (Approved or Rejected).
* **Responsive Dashboard:** React-based UI to efficiently view and handle requests.

## 🛠️ Tech Stack

**Frontend:**
* React 19 (Vite)
* React Router DOM
* Axios
* CSS (Custom styling)

**Backend:**
* Node.js & Express.js
* PostgreSQL (with `pg` package)
* JSON Web Token (`jsonwebtoken`)
* Bcrypt (`bcrypt`) for password hashing
* dotenv & Helmet

## 📁 Project Structure

```
approval-workflow-backend/
├── backend/          # Node.js + Express backend API
│   ├── src/          # Controllers, Models, Routes, Middlewares, Services
│   ├── database.sql  # Database schema definition
│   └── server.js     # Entry point
└── frontend/         # React + Vite frontend application
    ├── public/       # Static assets
    └── src/          # Components, Pages, Context, Hooks, Services
```

## 📋 Prerequisites

* [Node.js](https://nodejs.org/) (v16.x or later recommended)
* [PostgreSQL](https://www.postgresql.org/) database (local or cloud instance like Neon)

## ⚙️ Getting Started

Follow these steps to get the full-stack application running on your local machine.

### 1. Database Setup
Ensure PostgreSQL is running. You can run the included migration script in the backend to set up your tables:
```bash
cd backend
node run-migration.js
```
*(Note: This uses the configuration in your backend `.env` file.)*

### 2. Backend Setup
Navigate to the `backend` directory, install dependencies, configure environment variables, and start the server.

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=3000
DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
JWT_SECRET=your_super_secret_jwt_key
```

Start the backend development server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal, navigate to the `frontend` directory, install dependencies, and start the development server.

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend/` directory (if you need to customize the backend URL, otherwise defaults to the backend's port):
```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend development server:
```bash
npm run dev
```

## 👥 Usage & Roles

* **User:** Can create new requests (e.g., Leave, Expense, General) and view the status of their own requests.
* **Manager:** Cannot create requests. Has access to a dashboard to view all pending requests from users and can either "Approve" or "Reject" them.
