import pool from '../backend/config/db.js';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

async function seed() {
    try {
        console.log('Seeding database...');

        // Clear existing data (optional, but good for a fresh start)
        // Be careful with foreign keys
        await pool.execute('SET FOREIGN_KEY_CHECKS = 0');
        await pool.execute('TRUNCATE TABLE fuel_records');
        await pool.execute('TRUNCATE TABLE maintenance_records');
        await pool.execute('TRUNCATE TABLE trips');
        await pool.execute('TRUNCATE TABLE drivers');
        await pool.execute('TRUNCATE TABLE vehicles');
        await pool.execute('TRUNCATE TABLE users');
        await pool.execute('SET FOREIGN_KEY_CHECKS = 1');

        // Users
        const roles = ['DISPATCHER', 'FLEET_MANAGER', 'SAFETY_OFFICER', 'FINANCE'];
        const hashedPassword = await bcrypt.hash('demo', 10);
        for (const role of roles) {
            const email = `${role.toLowerCase()}@fleetflow.com`;
            await pool.execute(
                'INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)',
                [uuidv4(), `${role.replace('_', ' ')} Demo`, email, hashedPassword, role]
            );
        }

        // Vehicles
        const vehicles = [
            ['v1', 'FL-1024', 'Volvo', 'FH16', 2022, 'AVAILABLE', 25000, 45200, '2025-12-01', '2026-03-01', 'Diesel'],
            ['v2', 'FL-2048', 'Mercedes', 'Actros', 2023, 'AVAILABLE', 18000, 31000, '2026-01-15', '2026-04-15', 'Diesel'],
            ['v3', 'FL-3072', 'Scania', 'R500', 2021, 'AVAILABLE', 22000, 67800, '2026-02-01', '2026-02-28', 'Diesel'],
        ];
        for (const v of vehicles) {
            await pool.execute(
                'INSERT INTO vehicles (id, plate_number, make, model, year, status, capacity_kg, mileage, last_service_date, next_service_due, fuel_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                v
            );
        }

        // Drivers
        const drivers = [
            ['d1', 'Tom Harris', '+1-555-0101', 'CDL-78234', '2027-06-15', 'ON_DUTY', 234, 4.8],
            ['d2', 'Mike Johnson', '+1-555-0102', 'CDL-45678', '2026-08-20', 'ON_DUTY', 189, 4.5],
        ];
        for (const d of drivers) {
            await pool.execute(
                'INSERT INTO drivers (id, name, phone, license_number, license_expiry, status, total_trips, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
                d
            );
        }

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
}

seed();
