import { Router } from 'express';
import pool from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

// --- Vehicles ---
router.get('/vehicles', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM vehicles');
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/vehicles', async (req, res) => {
    try {
        const id = uuidv4();
        const { plate_number, make, model, year, capacity_kg, fuel_type } = req.body;
        await pool.execute(
            'INSERT INTO vehicles (id, plate_number, make, model, year, capacity_kg, fuel_type, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, plate_number, make, model, year, capacity_kg, fuel_type, 'AVAILABLE']
        );
        res.status(201).json({ id });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.patch('/vehicles/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        await pool.execute('UPDATE vehicles SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: 'Vehicle status updated' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// --- Drivers ---
router.get('/drivers', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM drivers');
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.patch('/drivers/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        await pool.execute('UPDATE drivers SET status = ? WHERE id = ?', [status, id]);
        res.json({ message: 'Driver status updated' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// --- Trips ---
router.get('/trips', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM trips');
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/trips', async (req, res) => {
    try {
        const id = uuidv4();
        const { vehicle_id, driver_id, origin, destination, scheduled_date, cargo_description, status } = req.body;

        await pool.execute(
            'INSERT INTO trips (id, vehicle_id, driver_id, origin, destination, scheduled_date, cargo_description, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id, vehicle_id, driver_id, origin, destination, scheduled_date, cargo_description, status || 'DRAFT']
        );

        // Track side effects: update vehicle and driver status if dispatched
        if (status === 'DISPATCHED') {
            await pool.execute('UPDATE vehicles SET status = "ON_TRIP" WHERE id = ?', [vehicle_id]);
            await pool.execute('UPDATE drivers SET status = "ON_TRIP" WHERE id = ?', [driver_id]);
        }

        res.status(201).json({ id });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.patch('/trips/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Get trip details first to handle status transitions
        const [rows]: any = await pool.execute('SELECT * FROM trips WHERE id = ?', [id]);
        const trip = rows[0];

        if (!trip) return res.status(404).json({ error: 'Trip not found' });

        await pool.execute('UPDATE trips SET status = ? WHERE id = ?', [status, id]);

        if (status === 'COMPLETED' || status === 'CANCELLED') {
            await pool.execute('UPDATE vehicles SET status = "AVAILABLE" WHERE id = ?', [trip.vehicle_id]);
            await pool.execute('UPDATE drivers SET status = "ON_DUTY" WHERE id = ?', [trip.driver_id]);
        }

        res.json({ message: 'Trip status updated' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// --- Maintenance ---
router.get('/maintenance', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM maintenance_records');
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/maintenance', async (req, res) => {
    try {
        const id = uuidv4();
        const { vehicle_id, type, date, cost, description, status } = req.body;
        await pool.execute(
            'INSERT INTO maintenance_records (id, vehicle_id, type, date, cost, description, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [id, vehicle_id, type, date, cost, description, status]
        );
        res.status(201).json({ id });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// --- Fuel ---
router.get('/fuel', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM fuel_records');
        res.json(rows);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/fuel', async (req, res) => {
    try {
        const id = uuidv4();
        const { vehicle_id, date, amount_liters, total_cost, location, receipt_url } = req.body;
        await pool.execute(
            'INSERT INTO fuel_records (id, vehicle_id, date, amount_liters, total_cost, location, receipt_url) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [id, vehicle_id, date, amount_liters, total_cost, location, receipt_url]
        );
        res.status(201).json({ id });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
