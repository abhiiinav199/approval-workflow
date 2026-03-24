# Approval Workflow Frontend

This is the React-based frontend application for the Approval Workflow System. It interfaces with the backend API to provide a comprehensive management dashboard tailored to different user roles (`User` and `Manager`).

## Features

* **Authentication UI:** Register and Login pages handling JWT securely.
* **Role-Based Views:** Custom UI implementations depending on whether the user is a normal `User` or a `Manager` (e.g. hiding 'New Request' buttons for Managers).
* **Request Dashboard:** Interface to view lists of pending, approved, or rejected requests.
* **Manager Actions:** Tools for Managers to efficiently approve or reject pending requests.
* **Modern Routing:** Fully integrated React Router for responsive single-page navigation.

## Prerequisites

* Node.js (v16.x or later)

## Getting Started

1. **Install Dependencies:**
   Navigate into the frontend directory in your terminal and install packages:
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Make sure to point the frontend to the backend server API. Create a `.env` file in the frontend folder if needed for API URL routing (depending on your setup, it might just use default proxying).
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```
   *(If you are hard-coding the localhost path in your `axios` fetch calls directly, you do not need an environment config)*

3. **Start the Development Server:**
   Start the frontend application on your local machine:
   ```bash
   npm run dev
   ```

## Folder Structure

* `src/pages/` - Higher-level React components representing full views (e.g., Login, Dashboard, Create Request).
* `src/components/` - Reusable UI components (e.g., Navbar, RequestTable, Filters).
* `src/services/` - Modules defining HTTP calls to the backend API (`requestService.js`, `authService.js`).
* `src/hooks/` - Custom React hooks for global states (e.g., `useAuth.js`).

## Tech Stack
* React
* React Router DOM
* Axios or Fetch API
