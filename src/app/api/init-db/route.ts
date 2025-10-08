import { NextResponse } from 'next/server';
import { initDB } from '../../lib/database';

export async function GET() {
  try {
    console.log('Manual database initialization requested');
    
    await initDB();
    
    return NextResponse.json({ 
      success: true,
      message: 'Database initialized successfully' 
    });
  } catch (error: any) {
    console.error('Database initialization failed:', error);
    
    return NextResponse.json(
      { 
        success: false,
        error: 'Database initialization failed',
        details: error.message 
      },
      { status: 500 }
    );
  }
}