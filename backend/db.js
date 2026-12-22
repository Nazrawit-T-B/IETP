import 'dotenv/config';
import {Pool} from 'pg';
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});
pool.on("error", (error) => {
    console.error("Unexpected database pool error:", error);
});

// Verify the database connection without keeping a client checked out.
pool.query("SELECT 1")
    .then(() => {
        console.log("Connected to the database");
    })
    .catch((error) => {
        console.error("Database connection check failed:", error);
    });
export default pool;