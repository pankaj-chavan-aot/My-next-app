import { NextResponse } from 'next/server';
import sql from '../../lib/database';

export async function GET() {
  try {
    const users = await sql`
      SELECT id, name, email, role, created_at 
      FROM users 
      ORDER BY created_at DESC
    `;

    return NextResponse.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}