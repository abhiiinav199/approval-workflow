import { pool } from '../config/db.js';
import { v4 as uuidv4 } from 'uuid';

export const createRequest = async ({ title, description, requestedBy, requestType, userId }) => {
  const id = uuidv4();
  const query = `
    INSERT INTO requests (id, title, description, requested_by, request_type, user_id)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *;
  `;
  const result = await pool.query(query, [id, title, description, requestedBy, requestType, userId]);
  return result.rows[0];
};

export const getRequests = async ({ status, type }) => {
  let query = `SELECT * FROM requests WHERE 1=1`;
  const params = [];
  let idx = 1;

  if (status) {
    query += ` AND status = $${idx++}`;
    params.push(status);
  }
  if (type) {
    query += ` AND request_type = $${idx++}`;
    params.push(type);
  }

  query += ` ORDER BY created_at DESC`;

  const result = await pool.query(query, params);
  return result.rows;
};

export const findById = async (id) => {
  const query = `SELECT * FROM requests WHERE id = $1`;
  const result = await pool.query(query, [id]);
  return result.rows[0] || null;
};

export const updateStatus = async (id, status) => {
  const query = `
    UPDATE requests
    SET status = $1, updated_at = NOW()
    WHERE id = $2
    RETURNING *;
  `;
  const result = await pool.query(query, [status, id]);
  return result.rows[0];
};
