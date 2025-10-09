

// // 'use client';

// // import { useEffect, useState } from 'react';
// // import { useRouter } from 'next/navigation';
// // import { Product } from 'types';
// // import styles from './dashboard.module.css';

// // interface UserState {
// //   id: number;
// //   name: string;
// //   email: string;
// //   role: string;
// // }

// // export default function Dashboard() {
// //   const [products, setProducts] = useState<Product[]>([]);
// //   const [user, setUser] = useState<UserState | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState('');
// //   const router = useRouter();

// //   useEffect(() => {
// //     const userData = localStorage.getItem('user');
// //     if (!userData) {
// //       router.push('/login');
// //       return;
// //     }
    
// //     try {
// //       const userObj = JSON.parse(userData);
// //       setUser(userObj);
// //       fetchProducts();
// //     } catch (error) {
// //       console.error('Error parsing user data:', error);
// //       router.push('/login');
// //     }
// //   }, [router]);

// //   const fetchProducts = async () => {
// //     try {
// //       setError('');
// //       const response = await fetch('/api/products');
      
// //       if (!response.ok) {
// //         throw new Error('Failed to fetch products');
// //       }

// //       const data = await response.json();
// //       setProducts(data.products || []);
// //     } catch (err) {
// //       console.error('Error fetching products:', err);
// //       setError('Failed to load products');
// //       setProducts([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) {
// //     return (
// //       <div className="container">
// //         <div className={styles.loading}>Loading...</div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="container">
// //       <div className={styles.dashboard}>
// //         <h1 className={styles.title}>Dashboard</h1>
// //         <p className={styles.welcome}>Welcome, {user?.name}!</p>
        
// //         {/* ... rest of the dashboard code ... */}
// //       </div>
// //     </div>
// //   );
// // }


// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { Product } from 'types';
// import styles from './dashboard.module.css';

// interface UserState {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
// }

// export default function Dashboard() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [user, setUser] = useState<UserState | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const router = useRouter();

//   useEffect(() => {
//     const userData = localStorage.getItem('user');
//     if (!userData) {
//       router.push('/login');
//       return;
//     }
    
//     try {
//       const userObj = JSON.parse(userData);
//       setUser(userObj);
      
//       // फक्त admin ला products fetch करू द्या
//       if (userObj.role === 'admin') {
//         fetchProducts();
//       } else {
//         setLoading(false);
//       }
//     } catch (error) {
//       console.error('Error parsing user data:', error);
//       router.push('/login');
//     }
//   }, [router]);

//   const fetchProducts = async () => {
//     try {
//       setError('');
//       const response = await fetch('/api/products');
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch products');
//       }

//       const data = await response.json();
//       setProducts(data.products || []);
//     } catch (err) {
//       console.error('Error fetching products:', err);
//       setError('Failed to load products');
//       setProducts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     localStorage.removeItem('token');
//     router.push('/login');
//   };

//   // Format date function
//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: '2-digit',
//       year: 'numeric'
//     });
//   };

//   if (loading) {
//     return (
//       <div className="container">
//         <div className={styles.loading}>Loading...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="container">
//       <div className={styles.dashboard}>
//         <div className={styles.header}>
//           <h1 className={styles.title}>Dashboard</h1>
//           <div className={styles.userInfo}>
//             <span>Welcome, {user?.name}!
//               <small>({user?.role})</small>
//             </span>
//             <button onClick={handleLogout} className={styles.logoutBtn}>
//               Logout
//             </button>
//           </div>
//         </div>

//         {/* Admin Dashboard */}
//         {user?.role === 'admin' && (
//           <div className={styles.adminSection}>
//             <h2>Admin Panel</h2>
//             <div className={styles.adminActions}>
//               <button 
//                 onClick={() => router.push('/admin/products')}
//                 className={styles.actionBtn}
//               >
//                 Manage Products
//               </button>
//               <button 
//                 onClick={() => router.push('/admin/users')}
//                 className={styles.actionBtn}
//               >
//                 Manage Users
//               </button>
//             </div>

//             {error && <div className={styles.error}>{error}</div>}
            
//             <div className={styles.productsSection}>
//               <h3>Products ({products.length})</h3>
//               {products.length > 0 ? (
//                 <div className={styles.productsGrid}>
//                   {products.map((product) => (
//                     <div key={product.id} className={styles.productCard}>
//                       <h4>{product.name}</h4>
//                       <p className={styles.price}>₹{product.price}</p>
//                       <p className={styles.description}>
//                         {product.description && product.description.length > 80 
//                           ? `${product.description.substring(0, 80)}...` 
//                           : product.description || 'No description available'
//                         }
//                       </p>
//                       <div className={styles.productMeta}>
//                         <span>ID: #{product.id}</span>
//                         {product.created_by_name && (
//                           <span>Created by: {product.created_by_name}</span>
//                         )}
//                         <span>Created: {formatDate(product.created_at)}</span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 !loading && <p>No products found</p>
//               )}
//             </div>
//           </div>
//         )}

//         {/* User Dashboard */}
//         {user?.role === 'user' && (
//           <div className={styles.userSection}>
//             <h2>User Dashboard</h2>
//             <div className={styles.userWelcome}>
//               <p>Hello <strong>{user?.name}</strong>! Welcome to your dashboard.</p>
//               <div className={styles.userCards}>
//                 <div className={styles.card}>
//                   <h3>Profile Information</h3>
//                   <p><strong>Email:</strong> {user?.email}</p>
//                   <p><strong>Role:</strong> {user?.role}</p>
//                   <p><strong>User ID:</strong> {user?.id}</p>
//                   <button className={styles.secondaryBtn}>
//                     Edit Profile
//                   </button>
//                 </div>
                
//                 <div className={styles.card}>
//                   <h3>Quick Actions</h3>
//                   <button className={styles.secondaryBtn}>
//                     View Orders
//                   </button>
//                   <button className={styles.secondaryBtn}>
//                     Change Password
//                   </button>
//                   <button className={styles.secondaryBtn}>
//                     Contact Support
//                   </button>
//                 </div>
                
//                 <div className={styles.card}>
//                   <h3>Account Status</h3>
//                   <p>Status: <span className={styles.active}>Active</span></p>
//                   <p>Member since: Recent</p>
//                   <button className={styles.secondaryBtn}>
//                     Account Settings
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Unknown Role */}
//         {user?.role !== 'admin' && user?.role !== 'user' && (
//           <div className={styles.unknownRole}>
//             <h2>Access Restricted</h2>
//             <p>Your role ({user?.role}) does not have access to this dashboard.</p>
//             <button onClick={handleLogout} className={styles.logoutBtn}>
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { Product } from 'types';
// import styles from './dashboard.module.css';

// interface UserState {
//   id: number;
//   name: string;
//   email: string;
//   role: string;
// }

// export default function Dashboard() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [user, setUser] = useState<UserState | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const router = useRouter();

//   useEffect(() => {
//     const userData = localStorage.getItem('user');
//     if (!userData) {
//       router.push('/login');
//       return;
//     }
    
//     try {
//       const userObj = JSON.parse(userData);
//       setUser(userObj);
      
//       // सर्व users ला products fetch करू द्या
//       fetchProducts();
//     } catch (error) {
//       console.error('Error parsing user data:', error);
//       router.push('/login');
//     }
//   }, [router]);

//   const fetchProducts = async () => {
//     try {
//       setError('');
//       const response = await fetch('/api/products');
      
//       if (!response.ok) {
//         throw new Error('Failed to fetch products');
//       }

//       const data = await response.json();
//       setProducts(data.products || []);
//     } catch (err) {
//       console.error('Error fetching products:', err);
//       setError('Failed to load products');
//       setProducts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem('user');
//     localStorage.removeItem('token');
//     router.push('/login');
//   };

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-IN', {
//       day: '2-digit',
//       month: '2-digit',
//       year: 'numeric'
//     });
//   };

//   if (loading) {
//     return (
//       <div className="container">
//         <div className={styles.loading}>Loading...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="container">
//       <div className={styles.dashboard}>
//         <div className={styles.header}>
//           <h1 className={styles.title}>Dashboard</h1>
//           <div className={styles.userInfo}>
//             <span>Welcome, {user?.name}!
//               <small>({user?.role})</small>
//             </span>
//             <button onClick={handleLogout} className={styles.logoutBtn}>
//               Logout
//             </button>
//           </div>
//         </div>

//         {/* Admin Dashboard */}
//         {user?.role === 'admin' && (
//           <div className={styles.adminSection}>
//             <h2>Admin Panel</h2>
//             <div className={styles.adminActions}>
//               <button 
//                 onClick={() => router.push('/admin/products')}
//                 className={styles.actionBtn}
//               >
//                 Manage Products
//               </button>
//               <button 
//                 onClick={() => router.push('/admin/users')}
//                 className={styles.actionBtn}
//               >
//                 Manage Users
//               </button>
//             </div>

//             {error && <div className={styles.error}>{error}</div>}
            
//             <div className={styles.productsSection}>
//               <h3>All Products ({products.length})</h3>
//               {products.length > 0 ? (
//                 <div className={styles.productsGrid}>
//                   {products.map((product) => (
//                     <div key={product.id} className={styles.productCard}>
//                       <h4>{product.name}</h4>
//                       <p className={styles.price}>₹{product.price}</p>
//                       <p className={styles.description}>
//                         {product.description && product.description.length > 80 
//                           ? `${product.description.substring(0, 80)}...` 
//                           : product.description || 'No description available'
//                         }
//                       </p>
//                       <div className={styles.productMeta}>
//                         <span>ID: #{product.id}</span>
//                         {product.created_by_name && (
//                           <span>Created by: {product.created_by_name}</span>
//                         )}
//                         <span>Created: {formatDate(product.created_at)}</span>
//                       </div>
//                       <div className={styles.adminActions}>
//                         <button className={styles.editBtn}>Edit</button>
//                         <button className={styles.deleteBtn}>Delete</button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 !loading && <p>No products found</p>
//               )}
//             </div>
//           </div>
//         )}

//         {/* User Dashboard - Products दाखवा */}
//         {user?.role === 'user' && (
//           <div className={styles.userSection}>
//             <h2>User Dashboard</h2>
            
//             {/* Products Section for Users */}
//             <div className={styles.productsSection}>
//               <h3>Available Products ({products.length})</h3>
//               {error && <div className={styles.error}>{error}</div>}
              
//               {products.length > 0 ? (
//                 <div className={styles.productsGrid}>
//                   {products.map((product) => (
//                     <div key={product.id} className={styles.productCard}>
//                       <h4>{product.name}</h4>
//                       <p className={styles.price}>₹{product.price}</p>
//                       <p className={styles.description}>
//                         {product.description && product.description.length > 100 
//                           ? `${product.description.substring(0, 100)}...` 
//                           : product.description || 'No description available'
//                         }
//                       </p>
//                       <div className={styles.userProductActions}>
//                         <button className={styles.viewBtn}>View Details</button>
//                         <button className={styles.buyBtn}>Add to Cart</button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               ) : (
//                 !loading && <p>No products available</p>
//               )}
//             </div>

//             {/* User Info Cards */}
//             <div className={styles.userWelcome}>
//               <div className={styles.userCards}>
//                 <div className={styles.card}>
//                   <h3>Profile Information</h3>
//                   <p><strong>Email:</strong> {user?.email}</p>
//                   <p><strong>Role:</strong> {user?.role}</p>
//                   <p><strong>User ID:</strong> {user?.id}</p>
//                   <button className={styles.secondaryBtn}>
//                     Edit Profile
//                   </button>
//                 </div>
                
//                 <div className={styles.card}>
//                   <h3>Quick Actions</h3>
//                   <button className={styles.secondaryBtn}>
//                     View Orders
//                   </button>
//                   <button className={styles.secondaryBtn}>
//                     Change Password
//                   </button>
//                   <button className={styles.secondaryBtn}>
//                     Contact Support
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Unknown Role */}
//         {user?.role !== 'admin' && user?.role !== 'user' && (
//           <div className={styles.unknownRole}>
//             <h2>Access Restricted</h2>
//             <p>Your role ({user?.role}) does not have access to this dashboard.</p>
//             <button onClick={handleLogout} className={styles.logoutBtn}>
//               Logout
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// ----------------------------------------------------------------------

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from 'types';
import styles from './dashboard.module.css';

interface UserState {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [user, setUser] = useState<UserState | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    
    try {
      const userObj = JSON.parse(userData);
      setUser(userObj);
      fetchProducts();
    } catch (error) {
      console.error('Error parsing user data:', error);
      router.push('/login');
    }
  }, [router]);

  const fetchProducts = async () => {
    try {
      setError('');
      const response = await fetch('/api/products', {
        credentials: 'include'
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await response.json();
      setProducts(data.products || []);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to load products');
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    router.push('/login');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container">
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className={styles.dashboard}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.brand}>
              <h1 className={styles.title}>Dashboard</h1>
              <p className={styles.subtitle}>Manage your account</p>
            </div>
            <div className={styles.userInfo}>
              <div className={styles.userBadge}>
                <div className={styles.avatar}>
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className={styles.userDetails}>
                  <span className={styles.userName}>{user?.name}</span>
                  <span className={styles.userRole}>{user?.role}</span>
                </div>
              </div>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                <span>Logout</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M17 16L21 12M21 12L17 8M21 12H9M9 4H7C5.89543 4 5 4.89543 5 6V18C5 19.1046 5.89543 20 7 20H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className={styles.mainContent}>
          {/* Admin Dashboard */}
          {user?.role === 'admin' && (
            <div className={styles.adminSection}>
              <div className={styles.sectionHeader}>
                <h2>Admin Panel</h2>
                <p>Manage your store and users</p>
              </div>

              <div className={styles.adminActions}>
                <div className={styles.actionCard} onClick={() => router.push('/admin/products')}>
                  <div className={styles.actionIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M20 7L12 3L4 7M20 7L12 11M20 7V17L12 21M12 11L4 7M12 11V21M4 7V17L12 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={styles.actionContent}>
                    <h3>Manage Products</h3>
                    <p>Add, edit or remove products</p>
                  </div>
                  <div className={styles.actionArrow}>→</div>
                </div>

                <div className={styles.actionCard} onClick={() => router.push('/admin/users')}>
                  <div className={styles.actionIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className={styles.actionContent}>
                    <h3>Manage Users</h3>
                    <p>View and manage user accounts</p>
                  </div>
                  <div className={styles.actionArrow}>→</div>
                </div>
              </div>

              {error && <div className={styles.errorBanner}>{error}</div>}
              
              <div className={styles.productsSection}>
                <div className={styles.sectionHeader}>
                  <h3>All Products ({products.length})</h3>
                  <button className={styles.addBtn} onClick={() => router.push('/admin/products')}>
                    + Add Product
                  </button>
                </div>
                
                {products.length > 0 ? (
                  <div className={styles.productsGrid}>
                    {products.map((product) => (
                      <div key={product.id} className={styles.productCard}>
                        <div className={styles.productHeader}>
                          <h4>{product.name}</h4>
                          <span className={styles.productPrice}>₹{product.price}</span>
                        </div>
                        <p className={styles.productDescription}>
                          {product.description && product.description.length > 100 
                            ? `${product.description.substring(0, 100)}...` 
                            : product.description || 'No description available'
                          }
                        </p>
                        <div className={styles.productMeta}>
                          <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>ID:</span>
                            <span>#{product.id}</span>
                          </div>
                          {product.created_by_name && (
                            <div className={styles.metaItem}>
                              <span className={styles.metaLabel}>By:</span>
                              <span>{product.created_by_name}</span>
                            </div>
                          )}
                          <div className={styles.metaItem}>
                            <span className={styles.metaLabel}>Added:</span>
                            <span>{formatDate(product.created_at)}</span>
                          </div>
                        </div>
                        <div className={styles.productActions}>
                          <button className={styles.editBtn}>Edit</button>
                          <button className={styles.deleteBtn}>Delete</button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>📦</div>
                    <h4>No products found</h4>
                    <p>Get started by adding your first product</p>
                    <button className={styles.addBtn} onClick={() => router.push('/admin/products')}>
                      + Add Product
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* User Dashboard - Modern Design */}
          {user?.role === 'user' && (
            <div className={styles.userSection}>
              {/* Welcome Banner */}
              <div className={styles.welcomeBanner}>
                <div className={styles.welcomeContent}>
                  <h2>Welcome back, {user?.name}! 👋</h2>
                  <p>Here's what's happening with your account today</p>
                </div>
                <div className={styles.welcomeStats}>
                  <div className={styles.statCard}>
                    <span className={styles.statNumber}>0</span>
                    <span className={styles.statLabel}>Orders</span>
                  </div>
                  <div className={styles.statCard}>
                    <span className={styles.statNumber}>0</span>
                    <span className={styles.statLabel}>Wishlist</span>
                  </div>
                </div>
              </div>

              {/* Products Section */}
              <div className={styles.productsSection}>
                <div className={styles.sectionHeader}>
                  <h3>Featured Products</h3>
                  <p>Discover our latest collection</p>
                </div>

                {error && <div className={styles.errorBanner}>{error}</div>}
                
                {products.length > 0 ? (
                  <div className={styles.productsGrid}>
                    {products.map((product) => (
                      <div key={product.id} className={styles.productCard}>
                        <div className={styles.productImage}>
                          <div className={styles.imagePlaceholder}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                              <path d="M4 16L8 12L12 16L20 8M4 16V20H20V4H4V16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </div>
                        </div>
                        <div className={styles.productContent}>
                          <div className={styles.productHeader}>
                            <h4>{product.name}</h4>
                            <span className={styles.productPrice}>₹{product.price}</span>
                          </div>
                          <p className={styles.productDescription}>
                            {product.description && product.description.length > 80 
                              ? `${product.description.substring(0, 80)}...` 
                              : product.description || 'No description available'
                            }
                          </p>
                          <div className={styles.productActions}>
                            <button className={styles.viewBtn}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8-11-8-11-8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                              View Details
                            </button>
                            <button className={styles.buyBtn}>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path d="M6 2L3 6V20C3 20.5304 3.21071 21.0391 3.58579 21.4142C3.96086 21.7893 4.46957 22 5 22H19C19.5304 22 20.0391 21.7893 20.4142 21.4142C20.7893 21.0391 21 20.5304 21 20V6L18 2H6Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M3 6H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M16 10C16 11.0609 15.5786 12.0783 14.8284 12.8284C14.0783 13.5786 13.0609 14 12 14C10.9391 14 9.92172 13.5786 9.17157 12.8284C8.42143 12.0783 8 11.0609 8 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>😔</div>
                    <h4>No products available</h4>
                    <p>Check back later for new products</p>
                  </div>
                )}
              </div>

              {/* User Info Cards */}
              <div className={styles.userInfoSection}>
                <div className={styles.infoGrid}>
                  <div className={styles.infoCard}>
                    <div className={styles.cardHeader}>
                      <div className={styles.cardIcon}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <h3>Profile Information</h3>
                    </div>
                    <div className={styles.cardContent}>
                      <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Email</span>
                        <span className={styles.infoValue}>{user?.email}</span>
                      </div>
                      <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>Role</span>
                        <span className={styles.infoValue}>{user?.role}</span>
                      </div>
                      <div className={styles.infoItem}>
                        <span className={styles.infoLabel}>User ID</span>
                        <span className={styles.infoValue}>#{user?.id}</span>
                      </div>
                    </div>
                    <button className={styles.cardBtn}>
                      Edit Profile
                    </button>
                  </div>

                  <div className={styles.infoCard}>
                    <div className={styles.cardHeader}>
                      <div className={styles.cardIcon}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                          <path d="M10.325 4.317C10.751 2.561 13.249 2.561 13.675 4.317C13.861 5.151 14.733 5.667 15.561 5.467C17.343 5.093 18.907 6.657 18.533 8.439C18.333 9.267 18.849 10.139 19.683 10.325C21.439 10.751 21.439 13.249 19.683 13.675C18.849 13.861 18.333 14.733 18.533 15.561C18.907 17.343 17.343 18.907 15.561 18.533C14.733 18.333 13.861 18.849 13.675 19.683C13.249 21.439 10.751 21.439 10.325 19.683C10.139 18.849 9.267 18.333 8.439 18.533C6.657 18.907 5.093 17.343 5.467 15.561C5.667 14.733 5.151 13.861 4.317 13.675C2.561 13.249 2.561 10.751 4.317 10.325C5.151 10.139 5.667 9.267 5.467 8.439C5.093 6.657 6.657 5.093 8.439 5.467C9.267 5.667 10.139 5.151 10.325 4.317Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                      <h3>Quick Actions</h3>
                    </div>
                    <div className={styles.cardContent}>
                      <button className={styles.quickActionBtn}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M9 5H7C5.89543 5 5 5.89543 5 7V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V7C19 5.89543 18.1046 5 17 5H15M9 5C9 6.10457 9.89543 7 11 7H13C14.1046 7 15 6.10457 15 5M9 5C9 3.89543 9.89543 3 11 3H13C14.1046 3 15 3.89543 15 5M15 5H9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        View Orders
                      </button>
                      <button className={styles.quickActionBtn}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M12 15V17M12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 7V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Change Password
                      </button>
                      <button className={styles.quickActionBtn}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path d="M18 8C19.6569 8 21 6.65685 21 5C21 3.34315 19.6569 2 18 2C16.3431 2 15 3.34315 15 5C15 6.65685 16.3431 8 18 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M6 15C7.65685 15 9 13.6569 9 12C9 10.3431 7.65685 9 6 9C4.34315 9 3 10.3431 3 12C3 13.6569 4.34315 15 6 15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M18 22C19.6569 22 21 20.6569 21 19C21 17.3431 19.6569 16 18 16C16.3431 16 15 17.3431 15 19C15 20.6569 16.3431 22 18 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M8.58984 13.51L15.4198 17.49" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M15.4098 6.51001L8.58984 10.49" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        Contact Support
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}