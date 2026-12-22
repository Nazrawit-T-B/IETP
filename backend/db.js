import 'dotenv/config';
import {Pool} from 'pg';
const pool = new Pool({
    connectionString: process.env.DATABASE_URL
});
// Establishes the connection to the database and logs a message if successful
pool.connect()
    .then(() => {   
        console.log('Connected to the database');
    })
    .catch((err) => {
        console.error('Error connecting to the database:', err);
    });
export default pool;