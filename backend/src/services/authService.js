import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as userModel from '../models/userModel.js';

const SALT_ROUNDS = 10;

export const register = async ({ name, email, password, role }) => {
  if (!name || name.trim().length === 0)
    throw { status: 400, message: 'Name is required' };
    
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    throw { status: 400, message: 'Valid email is required' };
    
  if (!password || password.length < 8)
    throw { status: 400, message: 'Password must be at least 8 characters' };

  const existing = await userModel.findByEmail(email);
  if (existing) throw { status: 409, message: 'Email already registered' };

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await userModel.createUser({ name, email, password: hashedPassword, role });

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
};

export const login = async ({ email, password }) => {
  const user = await userModel.findByEmail(email);
  if (!user) throw { status: 401, message: 'Invalid email or password' };

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw { status: 401, message: 'Invalid email or password' };

  const token = generateToken(user);
  return { user: sanitizeUser(user), token };
};

const generateToken = (user) =>
  jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );

const sanitizeUser = ({ id, name, email, role }) => ({ id, name, email, role });
