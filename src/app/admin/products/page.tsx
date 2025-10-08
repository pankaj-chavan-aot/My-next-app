'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Product, EditProductForm } from 'types';
import styles from './products.module.css';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editProduct, setEditProduct] = useState<EditProductForm>({
    name: '',
    description: '',
    price: ''
  });
  const [editLoading, setEditLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }

    const userObj = JSON.parse(userData);
    if (userObj.role !== 'admin') {
      router.push('/dashboard');
      return;
    }

    setUser(userObj);
    fetchProducts();
  }, [router]);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();

      if (data.success) {
        setProducts(data.products || []);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setEditProduct({
      name: product.name,
      description: product.description || '',
      price: product.price.toString()
    });
  };

  const handleUpdateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    setEditLoading(true);

    try {
      const response = await fetch(`/api/products/${editingProduct.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: editProduct.name,
          description: editProduct.description,
          price: parseFloat(editProduct.price)
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update product');
      }

      // Reset form and refresh products
      setEditingProduct(null);
      setEditProduct({ name: '', description: '', price: '' });
      fetchProducts();
      
      alert('Product updated successfully!');
    } catch (error) {
      console.error('Error updating product:', error);
      alert(error instanceof Error ? error.message : 'Failed to update product');
    } finally {
      setEditLoading(false);
    }
  };

  const handleDeleteProduct = async (productId: number) => {
    if (!confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setProducts(products.filter(product => product.id !== productId));
        alert('Product deleted successfully!');
      } else {
        alert('Failed to delete product');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Error deleting product');
    }
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setEditProduct({ name: '', description: '', price: '' });
  };

  if (loading) {
    return (
      <div className="container">
        <div className={styles.loading}>Loading Products...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className={styles.productsPage}>
        <div className={styles.header}>
          <h1 className={styles.title}>All Products</h1>
          <div className={styles.headerActions}>
            <Link href="/admin" className="btn">
              ← Back to Dashboard
            </Link>
            <Link href="/admin" className="btn btn-primary">
              Add New Product
            </Link>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h3>Total Products</h3>
            <p className={styles.statNumber}>{products.length}</p>
          </div>
        </div>

        {/* Edit Product Form */}
        {editingProduct && (
          <div className={styles.editFormOverlay}>
            <div className={styles.editFormContainer}>
              <form onSubmit={handleUpdateProduct} className={styles.editForm}>
                <h2>Edit Product: {editingProduct.name}</h2>
                
                <div className="form-group">
                  <label className="form-label">Product Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={editProduct.name}
                    onChange={(e) => setEditProduct({...editProduct, name: e.target.value})}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input"
                    value={editProduct.description}
                    onChange={(e) => setEditProduct({...editProduct, description: e.target.value})}
                    rows={4}
                    placeholder="Enter product description..."
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    value={editProduct.price}
                    onChange={(e) => setEditProduct({...editProduct, price: e.target.value})}
                    required
                    placeholder="0.00"
                  />
                </div>

                <div className={styles.formActions}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={editLoading}
                  >
                    {editLoading ? 'Updating...' : 'Update Product'}
                  </button>
                  <button 
                    type="button"
                    onClick={cancelEdit}
                    className="btn"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {products.length === 0 ? (
          <div className={styles.noProducts}>
            <h2>No Products Found</h2>
            <p>Start by adding your first product from the dashboard!</p>
            <Link href="/admin" className="btn btn-primary">
              Go to Dashboard
            </Link>
          </div>
        ) : (
          <div className={styles.productsSection}>
            <div className={styles.productsTable}>
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.id}</td>
                      <td>
                        <strong>{product.name}</strong>
                      </td>
                      <td>
                        {product.description ? (
                          product.description.length > 100 
                            ? `${product.description.substring(0, 100)}...`
                            : product.description
                        ) : (
                          <span style={{ color: '#999', fontStyle: 'italic' }}>
                            No description
                          </span>
                        )}
                      </td>
                      <td>
                        <strong>${product.price}</strong>
                      </td>
                      <td>{new Date(product.created_at).toLocaleDateString()}</td>
                      <td>
                        <div className={styles.actionButtons}>
                          <button 
                            onClick={() => handleEditProduct(product)}
                            className="btn btn-primary"
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => handleDeleteProduct(product.id)}
                            className="btn btn-danger"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}