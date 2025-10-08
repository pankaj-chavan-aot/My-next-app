// import { NextResponse } from 'next/server';
// import sql from '../../../lib/database';

// export async function GET(
//   request: Request,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const productId = parseInt(params.id);

//     const products = await sql`
//       SELECT p.*, u.name as created_by_name 
//       FROM products p 
//       LEFT JOIN users u ON p.created_by = u.id 
//       WHERE p.id = ${productId}
//     `;

//     if (products.length === 0) {
//       return NextResponse.json(
//         { error: 'Product not found' },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({ product: products[0] });
//   } catch (error) {
//     console.error('Error fetching product:', error);
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }

// export async function PUT(
//   request: Request,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const productId = parseInt(params.id);
//     const { name, description, price } = await request.json();

//     if (!name || !price) {
//       return NextResponse.json(
//         { error: 'Name and price are required' },
//         { status: 400 }
//       );
//     }

//     const updatedProducts = await sql`
//       UPDATE products 
//       SET name = ${name}, description = ${description || ''}, price = ${price}
//       WHERE id = ${productId}
//       RETURNING *
//     `;

//     if (updatedProducts.length === 0) {
//       return NextResponse.json(
//         { error: 'Product not found' },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json(
//       { product: updatedProducts[0], message: 'Product updated successfully' }
//     );
//   } catch (error) {
//     console.error('Error updating product:', error);
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }

// export async function DELETE(
//   request: Request,
//   { params }: { params: { id: string } }
// ) {
//   try {
//     const productId = parseInt(params.id);

//     // Check if product exists
//     const product = await sql`
//       SELECT id FROM products WHERE id = ${productId}
//     `;

//     if (product.length === 0) {
//       return NextResponse.json(
//         { error: 'Product not found' },
//         { status: 404 }
//       );
//     }

//     // Delete product
//     await sql`
//       DELETE FROM products WHERE id = ${productId}
//     `;

//     return NextResponse.json(
//       { message: 'Product deleted successfully' },
//       { status: 200 }
//     );
//   } catch (error) {
//     console.error('Error deleting product:', error);
//     return NextResponse.json(
//       { error: 'Internal server error' },
//       { status: 500 }
//     );
//   }
// }


import { NextResponse } from 'next/server';
import sql from '../../../lib/database';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const productId = parseInt(params.id);

    const products = await sql`
      SELECT p.*, u.name as created_by_name 
      FROM products p 
      LEFT JOIN users u ON p.created_by = u.id 
      WHERE p.id = ${productId}
    `;

    if (products.length === 0) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ product: products[0] });
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const productId = parseInt(params.id);
    const { name, description, price } = await request.json();

    if (!name || !price) {
      return NextResponse.json(
        { error: 'Name and price are required' },
        { status: 400 }
      );
    }

    // Check if product exists
    const existingProduct = await sql`
      SELECT id FROM products WHERE id = ${productId}
    `;

    if (existingProduct.length === 0) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Update product
    const updatedProducts = await sql`
      UPDATE products 
      SET 
        name = ${name},
        description = ${description || ''},
        price = ${parseFloat(price)}
      WHERE id = ${productId}
      RETURNING *
    `;

    return NextResponse.json(
      { 
        success: true,
        product: updatedProducts[0], 
        message: 'Product updated successfully' 
      }
    );
  } catch (error: any) {
    console.error('Error updating product:', error);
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

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const productId = parseInt(params.id);

    // Check if product exists
    const product = await sql`
      SELECT id FROM products WHERE id = ${productId}
    `;

    if (product.length === 0) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    // Delete product
    await sql`
      DELETE FROM products WHERE id = ${productId}
    `;

    return NextResponse.json(
      { message: 'Product deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}