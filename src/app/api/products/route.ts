// import { NextResponse } from 'next/server';
// import sql from '../../lib/database';

// export async function GET() {
//   try {
//     const products = await sql`
//       SELECT p.*, u.name as created_by_name 
//       FROM products p 
//       LEFT JOIN users u ON p.created_by = u.id 
//       ORDER BY p.created_at DESC
//     `;

//     return NextResponse.json({ products });
//   } catch (error) {
//     console.error('Error fetching products:', error);
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(request: Request) {
//   try {
//     const { name, description, price } = await request.json();

//     if (!name || !price) {
//       return NextResponse.json(
//         { error: 'Name and price are required' },
//         { status: 400 }
//       );
//     }

//     // For demo, using admin user as creator
//     const adminUser = await sql`
//       SELECT id FROM users WHERE role = 'admin' LIMIT 1
//     `;

//     if (adminUser.length === 0) {
//       return NextResponse.json(
//         { error: 'No admin user found' },
//         { status: 500 }
//       );
//     }

//     const newProducts = await sql`
//       INSERT INTO products (name, description, price, created_by) 
//       VALUES (${name}, ${description || ''}, ${price}, ${adminUser[0].id})
//       RETURNING *
//     `;

//     return NextResponse.json(
//       { product: newProducts[0], message: 'Product created successfully' },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error('Error creating product:', error);
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from 'next/server';
import sql from '../../lib/database';

export async function GET() {
  try {
    console.log('Fetching products...');
    
    if (!sql) {
      throw new Error('Database connection not available');
    }

    // Try to initialize database if tables don't exist
    try {
      const products = await sql`
        SELECT p.*, u.name as created_by_name 
        FROM products p 
        LEFT JOIN users u ON p.created_by = u.id 
        ORDER BY p.created_at DESC
      `;

      console.log(`Found ${products.length} products`);
      
      return NextResponse.json({ 
        success: true,
        products: products || [] 
      });
      
    } catch (tableError: any) {
      // If table doesn't exist, initialize database
      if (tableError.code === '42P01') { // relation doesn't exist
        console.log('Tables not found, initializing database...');
        const { initDB } = await import('../../lib/database');
        await initDB();
        
        // Try fetching products again
        const products = await sql`
          SELECT p.*, u.name as created_by_name 
          FROM products p 
          LEFT JOIN users u ON p.created_by = u.id 
          ORDER BY p.created_at DESC
        `;
        
        return NextResponse.json({ 
          success: true,
          products: products || [] 
        });
      }
      throw tableError;
    }
    
  } catch (error: any) {
    console.error('Error in products API:', error);
    
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to fetch products',
        details: error.message,
        code: error.code
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    if (!sql) {
      throw new Error('Database connection not available');
    }

    const { name, description, price } = await request.json();

    if (!name || !price) {
      return NextResponse.json(
        { 
          success: false,
          error: 'Name and price are required' 
        },
        { status: 400 }
      );
    }

    // Get any user as creator (for demo)
    const users = await sql`
      SELECT id FROM users LIMIT 1
    `;

    if (users.length === 0) {
      return NextResponse.json(
        { 
          success: false,
          error: 'No users found in database' 
        },
        { status: 500 }
      );
    }

    const creatorId = users[0].id;

    const newProducts = await sql`
      INSERT INTO products (name, description, price, created_by) 
      VALUES (${name}, ${description || ''}, ${parseFloat(price)}, ${creatorId})
      RETURNING *
    `;

    return NextResponse.json(
      { 
        success: true,
        product: newProducts[0], 
        message: 'Product created successfully' 
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Internal server error',
        details: error.message 
      },
      { status: 500 }
    );
  }
}