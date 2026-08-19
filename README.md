# Roxiler Systems Full-Stack Assessment 🚀

A comprehensive Role-Based Store Rating Application built for the Roxiler Systems Full-Stack Developer Internship assignment. 

![MERN/PERN Stack](https://img.shields.io/badge/Stack-MERN%2FPERN-blue.svg)
![React](https://img.shields.io/badge/Frontend-React.js-61DAFB.svg)
![Node](https://img.shields.io/badge/Backend-Node.js-339933.svg)
![Tailwind](https://img.shields.io/badge/CSS-Tailwind-38B2AC.svg)

## ✨ Standout Features Implemented (Beyond Basic Requirements)

I wanted to treat this assignment like a production-ready application rather than just a minimal viable product. Because of this, I have added several premium features:

1. **📊 Interactive Analytics Dashboard:** Integrated `recharts` in the Admin Dashboard to visualize system activity (Users vs Stores vs Ratings).
2. **📁 CSV Export Functionality:** Admins can instantly export the User directory into a standard `.csv` file with a single click.
3. **🔔 Premium UI & UX (Toast Notifications):** Replaced native browser alerts with modern `react-hot-toast` notifications. Added loading states to prevent double-submissions.
4. **🎨 Modern Tailwind Design System:** Implemented gradients, backdrop blurs, empty states, and responsive tables that look professional on all devices.
5. **🗄️ Robust Seeding Script:** Created an automated database seeder (`seed.js`) that provisions testing data safely while adhering to strict validation rules (e.g. Names > 20 characters).

---

## 🔐 Role-Based Access Control (RBAC)

The system supports a single-login gateway that dynamically routes users based on their JWT token claims.

### 1. System Administrator (`SYSTEM_ADMIN`)
- **Dashboard Overview:** View total counts of users, stores, and ratings with interactive bar charts.
- **Manage Users:** Create new normal users and store owners.
- **Manage Stores:** Create new stores and assign them to specific store owners.
- **Export Data:** Download user data as CSV.

### 2. Normal User (`NORMAL_USER`)
- **Explore:** View all available stores in the system.
- **Rate:** Submit a rating (1-5 stars) for any store. (A user can only rate a store once).
- **Modify:** Modify their existing ratings via the intuitive UI.

### 3. Store Owner (`STORE_OWNER`)
- **Store Insights:** View a dedicated dashboard listing all users who have rated their specific stores, along with the average ratings.

---

## 🛠️ Technical Implementation Details

- **Backend Architecture:** Built using Express.js following MVC patterns (Controllers & Routes separation). 
- **Database (Sequelize ORM):** Implemented using SQLite for zero-configuration testing ease, but the Sequelize ORM can instantly swap to MySQL/PostgreSQL just by changing the connection dialet.
- **Strict Validation Layer:** Implemented strict DB-level model validations exactly matching the PDF requirements:
  - User Names: Must be between 20 to 60 characters.
  - User Address: Maximum 400 characters.
  - Passwords: 8 to 16 characters containing at least 1 uppercase letter and 1 special character (validated via Regex during Auth).
- **Security:** 
  - Passwords hashed via `bcryptjs`.
  - API protected by `jsonwebtoken` (JWT) middlewares.

---

## 🚀 How to Run Locally

### 1. Backend Setup
```bash
cd backend
npm install
# The application uses SQLite, so no complex database setup is needed!
node seed.js    # (Optional) Seed the database with dummy users and stores
npm start
```
*Backend will run on `http://localhost:5000`*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend will run on `http://localhost:5173`*

### 3. Testing Credentials
If you ran `node seed.js`, you can use the following accounts to test different roles:
- **Admin:** `admin@roxiler.com` / `Password@123`
- **Store Owner:** `owner_1@roxiler.com` / `Password@123`
- **Normal User:** `user_1@roxiler.com` / `Password@123`

*(Note: All passwords are `Password@123` as it satisfies the uppercase and special character requirements).*

---

*Developed for the Roxiler Systems Internship Assessment.*