import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import fleetRoutes from './routes/fleet.routes.js';
import pool from './config/db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001; // Enforced 5001 to resolve macOS AirPlay conflict

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/fleet', fleetRoutes);

app.listen(PORT, async () => {
    console.log(`Server is running on port ${PORT}`);
    try {
        const connection = await pool.getConnection();
        console.log('✅ Connected to MySQL database successfully');
        connection.release();
    } catch (error) {
        console.error('❌ Failed to connect to MySQL database:', error);
    }
});

/*
Walkthrough Checklist:
- [x] Codebase Reorganization
- [x] Create Directory Structure (frontend, backend, database)
- [x] Move Database Schema & Scripts
- [x] Move Backend Logic
- [x] Move Frontend Assets & Source
- [x] Update Configuration & root scripts
- [x] Final Polish
*/
```
