# GalaEvents - Full-Stack Event Planner Web Application

GalaEvents is a modern, premium full-stack event planning web application designed to simplify booking and organizing corporate events, weddings, birthdays, anniversaries, and themed parties. Users can pick their decoration styles, select vendors, choose package tiers, add customized features, and complete secure simulated payments.

---

## 🚀 Key Features

* **7-Step Interactive Booking Wizard:** A structured, smooth step-by-step layout for configuring event details (Type, Decoration, Date, Vendors, Packages, Add-ons, and Checkout).
* **Robust User Authentication:**
  * Custom Signup and Login endpoints with password hashing.
  * **Authentic Google Sign-In:** A browser popup window simulation that communicates credentials back to the application using HTML5 `postMessage` protocol, registering or logging users in locally.
* **Reactive User Profiles:** A dynamic navigation header showing user circular avatar badges and dropdown menus ("Welcome Jahnavi" + "Logout" functionality) that listen to auth state changes.
* **Premium Payment Gateway Simulation:**
  * Interactive **Credit/Debit Card** checkout displaying a visual credit card cardholder badge.
  * **UPI QR Code** scanner equipped with a sliding laser-beam scanning animation and virtual UPI VPA inputs.
  * **Net Banking** bank option selection.
  * Processing delays simulating cryptographic secure handshakes followed by success animations.
* **Persistent Database Storage:** Backend saves all finalized event details and user registries directly to a local MongoDB instance.

---

## 🛠️ Technology Stack

### Frontend (Client)
* **React.js (v18)** - Core UI component library.
* **React Router DOM (v6)** - Client-side page routing and state tracking.
* **Axios** - HTTP client for API communications.
* **Vanilla CSS** - Premium layouts, keyframe animations, and styling.

### Backend (Server)
* **Node.js & Express.js (v5)** - REST API routing.
* **MongoDB & Mongoose (v8)** - NoSQL database and schema modeling.
* **JSON Web Tokens (JWT)** - Secure authorization.
* **BcryptJS** - Hash-encryption for password security.

---

## 📁 Repository Structure

```text
eventplanner/
├── client/                 # React Frontend Client
│   ├── public/             # Static assets (images, icons)
│   ├── src/
│   │   ├── api/            # API endpoints mapping (auth, events)
│   │   ├── components/     # Reusable UI wizard steps and navigation
│   │   ├── pages/          # Full page layouts (Home, Auth, EventPlanning)
│   │   └── styles/         # CSS style sheets and keyframe animations
│   ├── package.json
│   └── README.md
│
├── server/                 # Express Backend Server
│   ├── controllers/        # Route controllers (Auth operations)
│   ├── models/             # Mongoose Schemas (User, Event, Feedback)
│   ├── routes/             # Express API endpoints
│   ├── index.js            # Server root initialization
│   └── package.json
│
└── .gitignore              # Project-wide Git ignore file
```

---

## ⚙️ Local Installation & Setup

### Prerequisites
* **Node.js** (v18+ recommended)
* **MongoDB** (Local database instance active on port `27017`)

---

### Step 1: Clone and Configure the Server
1. Navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/eventplanner
   PORT=5001
   JWT_SECRET=your_jwt_secret_here
   ```
4. Start the backend server:
   ```bash
   node index.js
   ```
   *Expected Output:*
   ```text
   ✅ MongoDB connected
   🚀 Server running on port 5001
   ```

---

### Step 2: Configure and Start the Client
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `client/src` directory:
   ```env
   REACT_APP_API_URL=http://localhost:5001/api
   ```
4. Start the frontend React server:
   ```bash
   NODE_OPTIONS=--openssl-legacy-provider npm start
   ```
   *Expected Output:*
   ```text
   Compiled successfully!
   Local: http://localhost:3000/
   ```

---

## 🛡️ License

This project is licensed under the **ISC License**.
