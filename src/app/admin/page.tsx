
// // 'use client';

// // import { useEffect, useState } from 'react';
// // import { useRouter } from 'next/navigation';
// // import Link from 'next/link';
// // import { User, Product } from '../../../types';
// // import styles from './admin.module.css';

// // export default function AdminDashboard() {
// //   const [users, setUsers] = useState<User[]>([]);
// //   const [products, setProducts] = useState<Product[]>([]);
// //   const [stats, setStats] = useState({
// //     totalUsers: 0,
// //     totalProducts: 0,
// //   });
// //   const [user, setUser] = useState<any>(null);
// //   const router = useRouter();

// //   useEffect(() => {
// //     const userData = localStorage.getItem('user');
// //     if (!userData) {
// //       router.push('/login');
// //       return;
// //     }

// //     const userObj = JSON.parse(userData);
// //     if (userObj.role !== 'admin') {
// //       router.push('/dashboard');
// //       return;
// //     }

// //     setUser(userObj);
// //     fetchData();
// //   }, [router]);

// //   const fetchData = async () => {
// //     try {
// //       const [usersRes, productsRes] = await Promise.all([
// //         fetch('/api/users'),
// //         fetch('/api/products')
// //       ]);

// //       const usersData = await usersRes.json();
// //       const productsData = await productsRes.json();

// //       setUsers(usersData.users || []);
// //       setProducts(productsData.products || []);
// //       setStats({
// //         totalUsers: usersData.users?.length || 0,
// //         totalProducts: productsData.products?.length || 0,
// //       });
// //     } catch (error) {
// //       console.error('Error fetching data:', error);
// //     }
// //   };

// //   if (!user) {
// //     return <div className="container">Loading...</div>;
// //   }

// //   return (
// //     <div className="container">
// //       <div className={styles.adminDashboard}>
// //         <h1 className={styles.title}>Admin Dashboard</h1>
        
// //         <div className={styles.stats}>
// //           <div className={styles.statCard}>
// //             <h3>Total Users</h3>
// //             <p className={styles.statNumber}>{stats.totalUsers}</p>
// //           </div>
// //           <div className={styles.statCard}>
// //             <h3>Total Products</h3>
// //             <p className={styles.statNumber}>{stats.totalProducts}</p>
// //           </div>
// //         </div>

// //         <div className={styles.sections}>
// //           <div className={styles.section}>
// //             <div className={styles.sectionHeader}>
// //               <h2>Users Management</h2>
// //               <Link href="/admin/users" className="btn btn-primary">
// //                 Manage Users
// //               </Link>
// //             </div>
// //             <table className="table">
// //               <thead>
// //                 <tr>
// //                   <th>ID</th>
// //                   <th>Name</th>
// //                   <th>Email</th>
// //                   <th>Role</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {users.slice(0, 5).map((user) => (
// //                   <tr key={user.id}>
// //                     <td>{user.id}</td>
// //                     <td>{user.name}</td>
// //                     <td>{user.email}</td>
// //                     <td>
// //                       <span className={`${styles.roleBadge} ${user.role === 'admin' ? styles.roleAdmin : styles.roleUser}`}>
// //                         {user.role}
// //                       </span>
// //                     </td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>

// //           <div className={styles.section}>
// //             <div className={styles.sectionHeader}>
// //               <h2>Recent Products</h2>
// //             </div>
// //             <table className="table">
// //               <thead>
// //                 <tr>
// //                   <th>ID</th>
// //                   <th>Name</th>
// //                   <th>Price</th>
// //                   <th>Created</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 {products.slice(0, 5).map((product) => (
// //                   <tr key={product.id}>
// //                     <td>{product.id}</td>
// //                     <td>{product.name}</td>
// //                     <td>${product.price}</td>
// //                     <td>{new Date(product.created_at).toLocaleDateString()}</td>
// //                   </tr>
// //                 ))}
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';
// import { User, Product } from '../../../types';
// import styles from './admin.module.css';

// export default function AdminDashboard() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [products, setProducts] = useState<Product[]>([]);
//   const [stats, setStats] = useState({
//     totalUsers: 0,
//     totalProducts: 0,
//   });
//   const [user, setUser] = useState<any>(null);
//   const [showAddProduct, setShowAddProduct] = useState(false);
//   const [newProduct, setNewProduct] = useState({
//     name: '',
//     description: '',
//     price: ''
//   });
//   const [loading, setLoading] = useState(false);
//   const router = useRouter();

//   useEffect(() => {
//     const userData = localStorage.getItem('user');
//     if (!userData) {
//       router.push('/login');
//       return;
//     }

//     const userObj = JSON.parse(userData);
//     if (userObj.role !== 'admin') {
//       router.push('/dashboard');
//       return;
//     }

//     setUser(userObj);
//     fetchData();
//   }, [router]);

//   const fetchData = async () => {
//     try {
//       const [usersRes, productsRes] = await Promise.all([
//         fetch('/api/users'),
//         fetch('/api/products')
//       ]);

//       const usersData = await usersRes.json();
//       const productsData = await productsRes.json();

//       setUsers(usersData.users || []);
//       setProducts(productsData.products || []);
//       setStats({
//         totalUsers: usersData.users?.length || 0,
//         totalProducts: productsData.products?.length || 0,
//       });
//     } catch (error) {
//       console.error('Error fetching data:', error);
//     }
//   };

//   const handleAddProduct = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const response = await fetch('/api/products', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           name: newProduct.name,
//           description: newProduct.description,
//           price: parseFloat(newProduct.price)
//         }),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || 'Failed to add product');
//       }

//       // Reset form and refresh products
//       setNewProduct({ name: '', description: '', price: '' });
//       setShowAddProduct(false);
//       fetchData();
      
//       alert('Product added successfully!');
//     } catch (error) {
//       console.error('Error adding product:', error);
//       alert(error instanceof Error ? error.message : 'Failed to add product');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDeleteProduct = async (productId: number) => {
//     if (!confirm('Are you sure you want to delete this product?')) {
//       return;
//     }

//     try {
//       const response = await fetch(`/api/products/${productId}`, {
//         method: 'DELETE',
//       });

//       if (response.ok) {
//         // Remove product from local state
//         setProducts(products.filter(product => product.id !== productId));
//         setStats(prev => ({ ...prev, totalProducts: prev.totalProducts - 1 }));
//         alert('Product deleted successfully!');
//       } else {
//         const data = await response.json();
//         throw new Error(data.error || 'Failed to delete product');
//       }
//     } catch (error) {
//       console.error('Error deleting product:', error);
//       alert(error instanceof Error ? error.message : 'Failed to delete product');
//     }
//   };

//   if (!user) {
//     return <div className="container">Loading...</div>;
//   }

//   return (
//     <div className="container">
//       <div className={styles.adminDashboard}>
//         <h1 className={styles.title}>Admin Dashboard</h1>
        
//         <div className={styles.stats}>
//           <div className={styles.statCard}>
//             <h3>Total Users</h3>
//             <p className={styles.statNumber}>{stats.totalUsers}</p>
//           </div>
//           <div className={styles.statCard}>
//             <h3>Total Products</h3>
//             <p className={styles.statNumber}>{stats.totalProducts}</p>
//           </div>
//         </div>

//         <div className={styles.sections}>
//           {/* Users Management Section */}
//           <div className={styles.section}>
//             <div className={styles.sectionHeader}>
//               <h2>Users Management</h2>
//               <Link href="/admin/users" className="btn btn-primary">
//                 Manage Users
//               </Link>
//             </div>
//             <table className="table">
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Name</th>
//                   <th>Email</th>
//                   <th>Role</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.slice(0, 5).map((user) => (
//                   <tr key={user.id}>
//                     <td>{user.id}</td>
//                     <td>{user.name}</td>
//                     <td>{user.email}</td>
//                     <td>
//                       <span className={`${styles.roleBadge} ${user.role === 'admin' ? styles.roleAdmin : styles.roleUser}`}>
//                         {user.role}
//                       </span>
//                     </td>
//                     <td>
//                       <button 
//                         onClick={() => {/* Add edit functionality later */}}
//                         className="btn btn-primary"
//                         style={{ marginRight: '10px', padding: '5px 10px', fontSize: '12px' }}
//                       >
//                         Edit
//                       </button>
//                       <button 
//                         onClick={() => {/* We'll handle delete in users page */}}
//                         className="btn btn-danger"
//                         disabled={user.role === 'admin'}
//                         style={{ padding: '5px 10px', fontSize: '12px' }}
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//             {users.length > 5 && (
//               <div style={{ textAlign: 'center', marginTop: '15px' }}>
//                 <Link href="/admin/users" className="btn">
//                   View All Users ({users.length})
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Products Management Section */}
//           <div className={styles.section}>
//             <div className={styles.sectionHeader}>
//               <h2>Products Management</h2>
//               <div>
//                 <button 
//                   onClick={() => setShowAddProduct(!showAddProduct)}
//                   className="btn btn-primary"
//                   style={{ marginRight: '10px' }}
//                 >
//                   {showAddProduct ? 'Cancel' : 'Add New Product'}
//                 </button>
//                 <Link href="/admin/products" className="btn">
//                   View All Products
//                 </Link>
//               </div>
//             </div>

//             {/* Add Product Form */}
//             {showAddProduct && (
//               <form onSubmit={handleAddProduct} className={styles.productForm}>
//                 <div className="form-group">
//                   <label className="form-label">Product Name *</label>
//                   <input
//                     type="text"
//                     className="form-input"
//                     value={newProduct.name}
//                     onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
//                     required
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label className="form-label">Description</label>
//                   <textarea
//                     className="form-input"
//                     value={newProduct.description}
//                     onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
//                     rows={3}
//                     placeholder="Enter product description..."
//                   />
//                 </div>
//                 <div className="form-group">
//                   <label className="form-label">Price ($) *</label>
//                   <input
//                     type="number"
//                     step="0.01"
//                     min="0"
//                     className="form-input"
//                     value={newProduct.price}
//                     onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
//                     required
//                     placeholder="0.00"
//                   />
//                 </div>
//                 <button 
//                   type="submit" 
//                   className="btn btn-primary"
//                   disabled={loading}
//                 >
//                   {loading ? 'Adding Product...' : 'Add Product'}
//                 </button>
//               </form>
//             )}

//             {/* Products List */}
//             <div className={styles.productsList}>
//               <h3>Recent Products</h3>
//               {products.length === 0 ? (
//                 <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
//                   No products found. Add your first product!
//                 </p>
//               ) : (
//                 <table className="table">
//                   <thead>
//                     <tr>
//                       <th>ID</th>
//                       <th>Name</th>
//                       <th>Description</th>
//                       <th>Price</th>
//                       <th>Created</th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {products.slice(0, 5).map((product) => (
//                       <tr key={product.id}>
//                         <td>{product.id}</td>
//                         <td>
//                           <strong>{product.name}</strong>
//                         </td>
//                         <td>
//                           {product.description ? (
//                             product.description.length > 50 
//                               ? `${product.description.substring(0, 50)}...`
//                               : product.description
//                           ) : (
//                             <span style={{ color: '#999', fontStyle: 'italic' }}>
//                               No description
//                             </span>
//                           )}
//                         </td>
//                         <td>${product.price}</td>
//                         <td>{new Date(product.created_at).toLocaleDateString()}</td>
//                         <td>
//                           <div className={styles.actionButtons}>
//                             <button 
//                               onClick={() => {/* Add edit functionality later */}}
//                               className="btn btn-primary"
//                             >
//                               Edit
//                             </button>
//                             <button 
//                               onClick={() => handleDeleteProduct(product.id)}
//                               className="btn btn-danger"
//                             >
//                               Delete
//                             </button>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               )}
              
//               {products.length > 5 && (
//                 <div style={{ textAlign: 'center', marginTop: '15px' }}>
//                   <Link href="/admin/products" className="btn">
//                     View All Products ({products.length})
//                   </Link>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Product, EditProductForm } from '../../../types';
import styles from './admin.module.css';

export default function AdminDashboard() {
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
  });
  const [user, setUser] = useState<any>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: ''
  });
  const [editProduct, setEditProduct] = useState<EditProductForm>({
    name: '',
    description: '',
    price: ''
  });
  const [loading, setLoading] = useState(false);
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
    fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      const [usersRes, productsRes] = await Promise.all([
        fetch('/api/users'),
        fetch('/api/products')
      ]);

      const usersData = await usersRes.json();
      const productsData = await productsRes.json();

      setUsers(usersData.users || []);
      setProducts(productsData.products || []);
      setStats({
        totalUsers: usersData.users?.length || 0,
        totalProducts: productsData.products?.length || 0,
      });
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: newProduct.name,
          description: newProduct.description,
          price: parseFloat(newProduct.price)
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to add product');
      }

      // Reset form and refresh products
      setNewProduct({ name: '', description: '', price: '' });
      setShowAddProduct(false);
      fetchData();
      
      alert('Product added successfully!');
    } catch (error) {
      console.error('Error adding product:', error);
      alert(error instanceof Error ? error.message : 'Failed to add product');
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
      fetchData();
      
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
        setStats(prev => ({ ...prev, totalProducts: prev.totalProducts - 1 }));
        alert('Product deleted successfully!');
      } else {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete product');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert(error instanceof Error ? error.message : 'Failed to delete product');
    }
  };

  const cancelEdit = () => {
    setEditingProduct(null);
    setEditProduct({ name: '', description: '', price: '' });
  };

  if (!user) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <div className={styles.adminDashboard}>
        <h1 className={styles.title}>Admin Dashboard</h1>
        
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <h3>Total Users</h3>
            <p className={styles.statNumber}>{stats.totalUsers}</p>
          </div>
          <div className={styles.statCard}>
            <h3>Total Products</h3>
            <p className={styles.statNumber}>{stats.totalProducts}</p>
          </div>
        </div>

        <div className={styles.sections}>
          {/* Users Management Section */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>Users Management</h2>
              <Link href="/admin/users" className="btn btn-primary">
                Manage Users
              </Link>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.slice(0, 5).map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`${styles.roleBadge} ${user.role === 'admin' ? styles.roleAdmin : styles.roleUser}`}>
                        {user.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length > 5 && (
              <div style={{ textAlign: 'center', marginTop: '15px' }}>
                <Link href="/admin/users" className="btn">
                  View All Users ({users.length})
                </Link>
              </div>
            )}
          </div>

          {/* Products Management Section */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2>Products Management</h2>
              <div>
                <button 
                  onClick={() => setShowAddProduct(!showAddProduct)}
                  className="btn btn-primary"
                  style={{ marginRight: '10px' }}
                  disabled={!!editingProduct}
                >
                  {showAddProduct ? 'Cancel' : 'Add New Product'}
                </button>
                <Link href="/admin/products" className="btn">
                  View All Products
                </Link>
              </div>
            </div>

            {/* Add Product Form */}
            {showAddProduct && (
              <form onSubmit={handleAddProduct} className={styles.productForm}>
                <h3>Add New Product</h3>
                <div className="form-group">
                  <label className="form-label">Product Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                    rows={3}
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
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                    required
                    placeholder="0.00"
                  />
                </div>
                <div className={styles.formActions}>
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Adding Product...' : 'Add Product'}
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="btn"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* Edit Product Form */}
            {editingProduct && (
              <form onSubmit={handleUpdateProduct} className={styles.productForm}>
                <h3>Edit Product: {editingProduct.name}</h3>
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
                    rows={3}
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
                    {editLoading ? 'Updating Product...' : 'Update Product'}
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
            )}

            {/* Products List */}
            <div className={styles.productsList}>
              <h3>Recent Products</h3>
              {products.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
                  No products found. Add your first product!
                </p>
              ) : (
                <table className="table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Description</th>
                      <th>Price</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.slice(0, 5).map((product) => (
                      <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>
                          <strong>{product.name}</strong>
                        </td>
                        <td>
                          {product.description ? (
                            product.description.length > 50 
                              ? `${product.description.substring(0, 50)}...`
                              : product.description
                          ) : (
                            <span style={{ color: '#999', fontStyle: 'italic' }}>
                              No description
                            </span>
                          )}
                        </td>
                        <td>${product.price}</td>
                        <td>{new Date(product.created_at).toLocaleDateString()}</td>
                        <td>
                          <div className={styles.actionButtons}>
                            <button 
                              onClick={() => handleEditProduct(product)}
                              className="btn btn-primary"
                              disabled={showAddProduct}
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
              )}
              
              {products.length > 5 && (
                <div style={{ textAlign: 'center', marginTop: '15px' }}>
                  <Link href="/admin/products" className="btn">
                    View All Products ({products.length})
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}