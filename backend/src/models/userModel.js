import { pool } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

export const createUser = async ({ name, email, password, role = 'User' }) => {
  const id = uuidv4();
  const query = `
    INSERT INTO users (id, name, email, password, role)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, email, role, created_at;
  `;
  const result = await pool.query(query, [id, name, email, password, role]);
  return result.rows[0];
};

export const findByEmail = async (email) => {
  const query = `SELECT * FROM users WHERE email = $1`;
  const result = await pool.query(query, [email]);
  return result.rows[0] || null;
};

export const findById = async (id) => {
  const query = `SELECT id, name, email, role FROM users WHERE id = $1`;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};
