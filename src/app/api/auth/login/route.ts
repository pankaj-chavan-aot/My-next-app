// import { NextResponse } from 'next/server';
// import sql from '../../../lib/database';
// import { verifyPassword, generateToken } from '../../../lib/auth';
// import { User } from 'types';

// export async function POST(request: Request) {
//   try {
//     const { email, password } = await request.json();

//     if (!email || !password) {
//       return NextResponse.json(
//         { error: 'Email and password are required' },
//         { status: 400 }
//       );
//     }

//     // Find user
//     const users = await sql`
//       SELECT * FROM users WHERE email = ${email}
//     `;

//     if (users.length === 0) {
//       return NextResponse.json(
//         { error: 'Invalid email or password' },
//         { status: 401 }
//       );
//     }

//     const user = users[0];
//     const isValidPassword = await verifyPassword(password, user.password);

//     if (!isValidPassword) {
//       return NextResponse.json(
//         { error: 'Invalid email or password' },
//         { status: 401 }
//       );
//     }

//     const token = generateToken(user);

//     const response = NextResponse.json(
//       { 
//         message: 'Login successful',
//         user: {
//           id: user.id,
//           name: user.name,
//           email: user.email,
//           role: user.role
//         }
//       },
//       { status: 200 }
//     );

//     response.cookies.set('token', token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === 'production',
//       sameSite: 'strict',
//       maxAge: 60 * 60 * 24 * 7, // 1 week
//     });

//     return response;
//   } catch (error) {
//     console.error('Login error:', error);
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from 'next/server';
import sql from '../../../lib/database';
import { verifyPassword, generateToken } from '../../../lib/auth';
import { User } from 'types';

export async function POST(request: Request) {
  try {
    console.log('Login request received');
    
    if (!sql) {
      throw new Error('Database connection not available');
    }

    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Initialize database if needed
    try {
      const { initDB } = await import('../../../lib/database');
      await initDB();
    } catch (initError) {
      console.log('Database initialization during login:', initError);
    }

    // Find user
    const users = await sql`
      SELECT * FROM users WHERE email = ${email}
    `;

    if (users.length === 0) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const user = users[0];
    const isValidPassword = await verifyPassword(password, user.password);

    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const token = generateToken(user);

    const response = NextResponse.json(
      { 
        message: 'Login successful',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      { status: 200 }
    );

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    console.log('User logged in successfully:', user.email);
    return response;
    
  } catch (error: any) {
    console.error('Login error:', error);
    
    let errorMessage = 'Internal server error';
    if (error.message?.includes('ENOTFOUND')) {
      errorMessage = 'Database connection failed. Please check your internet connection.';
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}