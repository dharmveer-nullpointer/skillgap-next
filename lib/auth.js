import jwt from 'jsonwebtoken';

const SECRET = process.env.JWT_SECRET || 'skillbridge_secret_2025';

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '7d' });
}