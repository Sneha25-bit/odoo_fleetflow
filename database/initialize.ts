import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function init() {
    const config = {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || 'Sneha.k1825',
    };

    try {
        console.log(`Connecting to MySQL as ${config.user}...`);
        const connection = await mysql.createConnection(config);

        console.log(`Creating database ${process.env.DB_NAME}...`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
        await connection.query(`USE \`${process.env.DB_NAME}\`;`);

        console.log('Reading schema.sql...');
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Split schema by semicolon to run multiple queries
        // This is a simple split, might need more logic for complex scripts
        const queries = schema
            .split(';')
            .map(q => q.trim())
            .filter(q => q.length > 0);

        console.log(`Executing ${queries.length} queries...`);
        for (const query of queries) {
            await connection.query(query);
        }

        console.log('✅ Database initialization complete!');
        await connection.end();
        process.exit(0);
    } catch (error: any) {
        if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.error('❌ Access Denied: Please check your DB_PASS in .env file.');
        } else {
            console.error('❌ Initialization failed:', error.message);
        }
        process.exit(1);
    }
}

init();
