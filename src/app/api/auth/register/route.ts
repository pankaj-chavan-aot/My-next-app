// import { NextResponse } from 'next/server';
// import sql from '../../../lib/database';
// import { hashPassword, generateToken } from '../../../lib/auth';
// import { User } from 'types';

// export async function POST(request: Request) {
//   try {
//     const { name, email, password } = await request.json();

//     if (!name || !email || !password) {
//       return NextResponse.json(
//         { error: 'All fields are required' },
//         { status: 400 }
//       );
//     }

//     // Check if user exists
//     const existingUsers = await sql`
//       SELECT id FROM users WHERE email = ${email}
//     `;

//     if (existingUsers.length > 0) {
//       return NextResponse.json(
//         { error: 'User already exists with this email' },
//         { status: 400 }
//       );
//     }

//     // Hash password and create user
//     const hashedPassword = await hashPassword(password);
    
//     const newUsers = await sql`
//       INSERT INTO users (name, email, password, role) 
//       VALUES (${name}, ${email}, ${hashedPassword}, 'user')
//       RETURNING id, name, email, role, created_at
//     `;

//     const user: User = newUsers[0];
//     const token = generateToken(user);

//     const response = NextResponse.json(
//       { 
//         message: 'User created successfully',
//         user: {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//           role: user.role
//         }
//       },
//       { status: 201 }
//     );

//     response.cookies.set('token', token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: 'strict',
//       maxAge: 60 * 60 * 24 * 7, // 1 week
//     });

//     return response;
//   } catch (error) {
//     console.error('Registration error:', error);
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from 'next/server';
import sql from '../../../lib/database';
import { hashPassword, generateToken } from '../../../lib/auth';
import { User } from 'types';

export async function POST(request: Request) {
  try {
    console.log('Registration request received');
    
    if (!sql) {
      throw new Error('Database connection not available');
    }

    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Initialize database if needed
    try {
      const { initDB } = await import('../../../lib/database');
      await initDB();
    } catch (initError) {
      console.log('Database initialization during registration:', initError);
    }

    // Check if user exists
    const existingUsers = await sql`
      SELECT id FROM users WHERE email = ${email}
    `;

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { error: 'User already exists with this email' },
        { status: 400 }
      );
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    
    const newUsers = await sql`
      INSERT INTO users (name, email, password, role) 
      VALUES (${name}, ${email}, ${hashedPassword}, 'user')
      RETURNING id, name, email, role, created_at
    `;

    const user: User = newUsers[0];
    const token = generateToken(user);

    const response = NextResponse.json(
      { 
        message: 'User created successfully',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      { status: 201 }
    );

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    console.log('User registered successfully:', user.email);
    return response;
    
  } catch (error: any) {
    console.error('Registration error:', error);
    
    // More specific error messages
    let errorMessage = 'Internal server error';
    if (error.message?.includes('ENOTFOUND')) {
      errorMessage = 'Database connection failed. Please check your internet connection.';
    } else if (error.message?.includes('database connection not available')) {
      errorMessage = 'Database configuration error. Please check your environment variables.';
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}