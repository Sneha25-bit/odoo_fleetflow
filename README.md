# 🚚 FleetFlow: Enterprise Fleet Management System

**FleetFlow** is a premium, full-stack enterprise solution designed to streamline logistics and fleet operations. Built with a focus on visual excellence and operational efficiency, it provides a centralized platform for dispatchers, managers, and finance officers to handle large-scale transportation data with ease.

---

## ✨ Why FleetFlow is the Best (USPs)

- **🎨 Premium Aesthetic**: A state-of-the-art UI featuring **Glassmorphism**, cinematic backgrounds, and smooth micro-animations. It doesn't just work; it looks elite.
- **🔐 Intelligent Role-Based Access**: Specialized dashboards for **4 distinct user roles**, ensuring everyone sees only what they need to manage (Dispatch, Maintenance, Finance, or Safety).
- **🗃️ Robust Data Integrity**: Powered by a high-performance **MySQL** backend with strict validation schemas and relational consistency.
- **🌓 Dynamic Visual Modes**: Full support for **Deep Slate Dark Mode** and **Clean Light Mode**, tailored for 24/7 logistics hub environments.
- **🏗️ Industrial Grade Architecture**: A clean, modular codebase organized into **frontend**, **backend**, and **database** layers for maximum scalability.

---

## 🚀 The FleetFlow Workflow

1.  **Landing & Context**: Users arrive at a cinematic landing page that highlights the system's capabilities.
2.  **Secure Authentication**: A glass-morphic login portal validates users and detects their role.
3.  **Role-Specific Dashboard**:
    *   **Dispatchers** see real-time trip tracking and driver lists.
    *   **Fleet Managers** get total oversight, including analytics and vehicle health.
    *   **Safety Officers** focus on maintenance compliance and driver ratings.
    *   **Finance Officers** track fuel expenses and total operational costs.
4.  **Operational Intelligence**: Every module (Trips, Fuel, Maintenance) interacts with the live MySQL database, providing real-time toast feedback via **Sonner**.

---

## 🔑 Demo Access (Seeded Logins)

Once the database is initialized and seeded, use the following credentials to explore different perspectives:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Fleet Manager** | `fleet_manager@fleetflow.com` | `demo` |
| **Dispatcher** | `dispatcher@fleetflow.com` | `demo` |
| **Safety Officer** | `safety_officer@fleetflow.com` | `demo` |
| **Finance Officer** | `finance@fleetflow.com` | `demo` |

---

## 🛠️ Technology Stack

*   **Frontend**: React (Vite), Tailwind CSS, Lucide Icons, Recharts, Sonner.
*   **Backend**: Node.js (Express), JSON Web Tokens (JWT), BcryptJS.
*   **Database**: MySQL with relational integrity.
*   **Tooling**: TSX for high-speed ESM execution, ESLint for code quality.

---

## ⚙️ Quick Start Guide

### 1. Prerequisites
Ensure you have **Node.js** and a **MySQL** instance running.

### 2. Configuration
Create a `.env` file in the root directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASS=your_mysql_password
DB_NAME=fleetflow_db
JWT_SECRET=super_secret_key
PORT=5001
```

### 3. Installation & Database Setup
```bash
# Install dependencies
npm install

# Initialize Database Schema
npm run db:init

# Seed Demo Data
npm run db:seed
```

### 4. Running the App
The system uses Port **5001** for the backend to avoid common macOS AirPlay conflicts.

```bash
# Start Backend
npm run server:dev

# Start Frontend
npm run dev
```

---

## 📁 Project Structure
*   **`/database`**: SQL schemas, initialization scripts, and seeders.
*   **`/backend`**: Express API server, routes, middleware, and database configuration.
*   **`/frontend`**: React application, components, and premium styling configurations.

---

*Developed with a commitment to visual excellence and high-performance logistics.*
