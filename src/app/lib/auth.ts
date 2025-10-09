// import jwt from 'jsonwebtoken';
// import bcrypt from 'bcryptjs';
// // import { User } from '../../types';
// import { User } from 'types';

// const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// export async function hashPassword(password: string): Promise<string> {
//   return bcrypt.hash(password, 12);
// }

// export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
//   return bcrypt.compare(password, hashedPassword);
// }

// export function generateToken(user: User): string {
//   return jwt.sign(
//     { userId: user.id, email: user.email, role: user.role },
//     JWT_SECRET,
//     { expiresIn: '7d' }
//   );
// }

// export function verifyToken(token: string): any {
//   return jwt.verify(token, JWT_SECRET);
// }

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../../types';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-for-development';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export function generateToken(user: User): string {
  return jwt.sign(
    { 
      userId: user.id, 
      email: user.email, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyToken(token: string): { userId: number; email: string; role: string } {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number; email: string; role: string };
    return decoded;
  } catch (error) {
    throw new Error('Invalid token');
  }
}