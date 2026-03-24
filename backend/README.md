# Approval Workflow Backend

This is the backend for the Approval Workflow System, built with Node.js, Express, and PostgreSQL. It provides a REST API for user authentication and managing requests (e.g., Leave, Expense, General), complete with an approval workflow logic involving "Users" and "Managers".

## Features

* **JWT Authentication:** Secure user registration, login, and token generation.
* **Role-Based Access Control (RBAC):** Distinct roles for `User` and `Manager` to limit access to sensitive actions.
* **Request Management:** APIs for creating, viewing, and updating request statuses.
* **PostgreSQL Database:** Reliable and robust data storage configuration using the `pg` package.

## Prerequisites

* Node.js (v16.x or later)
* PostgreSQL Database (e.g., local server or a cloud DB like Neon)

## Getting Started

1. **Install Dependencies:**
   Navigate your terminal into this directory and run:
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   Create a `.env` file in the root of the backend directory with the following variables:
   ```env
   PORT=3000
   DATABASE_URL=postgresql://user:password@host/dbname?sslmode=require
   JWT_SECRET=your_super_secret_jwt_key
   ```

3. **Database Migration:**
   This project uses `database.sql` to initialize standard database schemas. You can run the included migration script to create the required tables (`users`, `requests`).
   *Note: Running this will drop your existing tables if they exist.*
   ```bash
   node run-migration.js
   ```

4. **Start the Development Server:**
   This project uses `nodemon` for automatic reloading.
   ```bash
   npm run dev
   ```

## Tech Stack
* Node.js, Express.js
* PostgreSQL (`pg`)
* JSON Web Token (`jsonwebtoken`)
* Bcrypt (`bcrypt`)
