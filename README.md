# BeastMode Gym - Full Stack MERN Application

A production-grade Gym Management System built with React, Node.js, Express, and MongoDB.

## Features

### Frontend
- **Modern UI/UX**: Built with Tailwind CSS and custom animations.
- **Smooth Scrolling**: Integrated Lenis for premium scroll feel.
- **Animations**: GSAP ScrollTrigger for scroll-based reveals and interactions.
- **Authentication**: Secure Login/Register with JWT.
- **Responsive**: Fully responsive design for all devices.
- **Dashboard**: User and Admin dashboards for management.

### Backend
- **REST API**: robust API with Express.js.
- **Database**: MongoDB with Mongoose schemas.
- **Authentication**: JWT-based auth with secure cookie/header handling.
- **Role-Based Access**: User and Admin role separation.
- **Models**:
  - Users (Members)
  - Trainers
  - Programs
  - Schedules (Classes)
  - Bookings
  - Payments

## Setup Instructions

1. **Install Dependencies**
   ```bash
   # Root (for concurrent runner)
   npm install

   # Server
   cd server
   npm install

   # Client
   cd client
   npm install
   ```

2. **Environment Variables**
   - Backend: `server/.env` is already configured.
   - Frontend: `client/.env` is already configured.
   - **Database**: Ensure you have MongoDB running locally or update `MONGODB_URI` in `server/.env`.

3. **Run the Application**
   From the root directory:
   ```bash
   npm start
   ```
   This will start both the Backend (port 5000) and Frontend (port 5173/3000) concurrently.

4. **Access**
   - Frontend: `http://localhost:5173` (or whatever Vite assigns)
   - Backend API: `http://localhost:5000`

## Project Structure

```
beastmode-gym/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── assets/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React Context (Auth)
│   │   ├── hooks/          # Custom Hooks (useSmoothScroll)
│   │   ├── layouts/        # Page Layouts
│   │   ├── pages/          # Application Pages
│   │   ├── services/       # API Services (Axios)
│   │   └── utils/          # Helper functions
│   └── ...
├── server/                 # Node.js Backend
│   ├── config/             # DB Config
│   ├── controllers/        # Request Handlers
│   ├── middleware/         # Auth & Error Middleware
│   ├── models/             # Mongoose Models
│   ├── routes/             # API Routes
│   └── ...
└── package.json            # Root configuration
```
