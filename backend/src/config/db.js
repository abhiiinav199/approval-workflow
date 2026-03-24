import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});
pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client:', err.message);
});
// ✅ Function to connect DB
const connectDB = async () => {
  try {
    await pool.connect();
    console.log("✅ Neon PostgreSQL connected");
  } catch (err) {
    console.error("❌ DB connection error:", err);
    process.exit(1);
  }
};

export { pool, connectDB };