// import { neon } from '@neondatabase/serverless';

// const sql = neon(process.env.DATABASE_URL!);

// export async function initDB() {
//   // Create users table
//   await sql`
//     CREATE TABLE IF NOT EXISTS users (
//       id SERIAL PRIMARY KEY,
//       email VARCHAR(255) UNIQUE NOT NULL,
//       password VARCHAR(255) NOT NULL,
//       name VARCHAR(255) NOT NULL,
//       role VARCHAR(50) DEFAULT 'user',
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )
//   `;

//   // Create products table
//   await sql`
//     CREATE TABLE IF NOT EXISTS products (
//       id SERIAL PRIMARY KEY,
//       name VARCHAR(255) NOT NULL,
//       description TEXT,
//       price DECIMAL(10,2) NOT NULL,
//       created_by INTEGER REFERENCES users(id),
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     )
//   `;

//   // Create default admin user
//   const adminExists = await sql`
//     SELECT id FROM users WHERE email = 'admin@example.com'
//   `;

//   if (adminExists.length === 0) {
//     const bcrypt = await import('bcryptjs');
//     const hashedPassword = await bcrypt.hash('admin123', 12);
    
//     await sql`
//       INSERT INTO users (email, password, name, role) 
//       VALUES ('admin@example.com', ${hashedPassword}, 'Admin User', 'admin')
//     `;
//   }
// }

// export default sql;


import { neon } from '@neondatabase/serverless';

// Initialize SQL connection
let sql: any;

try {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL environment variable is not set');
  }
  sql = neon(process.env.DATABASE_URL);
  console.log('Database connection initialized');
} catch (error) {
  console.error('Failed to initialize database connection:', error);
  sql = null;
}

export async function initDB() {
  if (!sql) {
    console.error('Database connection not available');
    return;
  }

  try {
    console.log('Starting database initialization...');

    // Create users table
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    console.log('Users table created/verified');

    // Create products table
    await sql`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL,
        created_by INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    console.log('Products table created/verified');

    // Create default admin user
    try {
      const adminExists = await sql`
        SELECT id FROM users WHERE email = 'admin@example.com'
      `;

      if (adminExists.length === 0) {
        const bcrypt = await import('bcryptjs');
        const hashedPassword = await bcrypt.hash('admin123', 12);
        
        await sql`
          INSERT INTO users (email, password, name, role) 
          VALUES ('admin@example.com', ${hashedPassword}, 'Admin User', 'admin')
        `;
        console.log('Default admin user created');
      } else {
        console.log('Admin user already exists');
      }
    } catch (userError) {
      console.error('Error creating admin user:', userError);
    }

    // Add some sample products if none exist
    try {
      const productsExist = await sql`
        SELECT id FROM products LIMIT 1
      `;

      if (productsExist.length === 0) {
        // Get admin user ID
        const adminUser = await sql`
          SELECT id FROM users WHERE email = 'admin@example.com' LIMIT 1
        `;
        
        if (adminUser.length > 0) {
          await sql`
            INSERT INTO products (name, description, price, created_by) 
            VALUES 
            ('Laptop', 'High-performance laptop', 999.99, ${adminUser[0].id}),
            ('Smartphone', 'Latest smartphone', 699.99, ${adminUser[0].id}),
            ('Headphones', 'Wireless headphones', 199.99, ${adminUser[0].id})
          `;
          console.log('Sample products created');
        }
      } else {
        console.log('Products already exist');
      }
    } catch (productError) {
      console.error('Error creating sample products:', productError);
    }

    console.log('Database initialization completed successfully');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

export default sql;