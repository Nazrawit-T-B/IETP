import 'dotenv/config';
import { Pool } from 'pg';

console.log("DATABASE_URL exists:", !!process.env.DATABASE_URL);

if (process.env.DATABASE_URL) {
    console.log(
        "Database hostname:",
        new URL(process.env.DATABASE_URL).hostname
    );
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});

pool.on("error", (error) => {
    console.error("Unexpected database pool error:", error);
});

pool.query("SELECT 1")
    .then(() => {
        console.log("Connected to Neon PostgreSQL");
    })
    .catch((error) => {
        console.error("Database connection check failed:", error);
    });

export default pool;