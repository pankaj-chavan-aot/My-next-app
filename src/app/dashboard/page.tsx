// // // 'use client';

// // // import { useEffect, useState } from 'react';
// // // import { useRouter } from 'next/navigation';
// // // import { Product } from '../../../types';
// // // import styles from './dashboard.module.css';

// // // export default function Dashboard() {
// // //   const [products, setProducts] = useState<Product[]>([]);
// // //   const [user, setUser] = useState<any>(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const router = useRouter();

// // //   useEffect(() => {
// // //     const userData = localStorage.getItem('user');
// // //     if (!userData) {
// // //       router.push('/login');
// // //       return;
// // //     }
// // //     setUser(JSON.parse(userData));
// // //     fetchProducts();
// // //   }, [router]);

// // //   const fetchProducts = async () => {
// // //     try {
// // //       const response = await fetch('/api/products');
// // //       const data = await response.json();
// // //       setProducts(data.products || []);
// // //     } catch (error) {
// // //       console.error('Error fetching products:', error);
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   };

// // //   if (loading) {
// // //     return <div className="container">Loading...</div>;
// // //   }

// // //   return (
// // //     <div className="container">
// // //       <div className={styles.dashboard}>
// // //         <h1 className={styles.title}>Dashboard</h1>
// // //         <p className={styles.welcome}>Welcome, {user?.name}!</p>
        
// // //         <div className={styles.productsSection}>
// // //           <h2>Products</h2>
// // //           <div className={styles.productsGrid}>
// // //             {products.map((product) => (
// // //               <div key={product.id} className={styles.productCard}>
// // //                 <h3>{product.name}</h3>
// // //                 <p>{product.description}</p>
// // //                 <p className={styles.price}>${product.price}</p>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // 'use client';

// // import { useEffect, useState } from 'react';
// // import { useRouter } from 'next/navigation';
// // import { Product } from '../../../types';
// // import styles from './dashboard.module.css';

// // export default function Dashboard() {
// //   const [products, setProducts] = useState<Product[]>([]);
// //   const [user, setUser] = useState<any>(null);
// //   const [loading, setLoading] = useState(true);
// //   const router = useRouter();

// //   useEffect(() => {
// //     const userData = localStorage.getItem('user');
// //     if (!userData) {
// //       router.push('/login');
// //       return;
// //     }
// //     setUser(JSON.parse(userData));
// //     fetchProducts();
// //   }, [router]);

// //   const fetchProducts = async () => {
// //     try {
// //       const response = await fetch('/api/products');
// //       const data = await response.json();
// //       setProducts(data.products || []);
// //     } catch (error) {
// //       console.error('Error fetching products:', error);
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (loading) {
// //     return <div className="container">Loading...</div>;
// //   }

// //   return (
// //     <div className="container">
// //       <div className={styles.dashboard}>
// //         <h1 className={styles.title}>Dashboard</h1>
// //         <p className={styles.welcome}>Welcome, {user?.name}!</p>
        
// //         <div className={styles.productsSection}>
// //           <h2>Products</h2>
// //           <div className={styles.productsGrid}>
// //             {products.map((product) => (
// //               <div key={product.id} className={styles.productCard}>
// //                 <h3>{product.name}</h3>
// //                 <p>{product.description}</p>
// //                 <p className={styles.price}>${product.price}</p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// 'use client';

// import { useEffect, useState } from 'react';
// import { useRouter } from 'next/navigation';
// import { Product } from '../../../types';
// import styles from './dashboard.module.css';

// export default function Dashboard() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [user, setUser] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const router = useRouter();

//   useEffect(() => {
//     const userData = localStorage.getItem('user');
//     if (!userData) {
//       router.push('/login');
//       return;
//     }
//     setUser(JSON.parse(userData));
//     fetchProducts();
//   }, [router]);

//   const fetchProducts = async () => {
//     try {
//       setError('');
//       const response = await fetch('/api/products');
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || 'Failed to fetch products');
//       }

//       if (!data.success) {
//         throw new Error(data.error || 'Failed to load products');
//       }

//       setProducts(data.products || []);
//     } catch (err) {
//       console.error('Error fetching products:', err);
//       setError(err instanceof Error ? err.message : 'Failed to load products');
//       setProducts([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="container">
//         <div className={styles.loading}>
//           <h2>Loading Dashboard...</h2>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="container">
//       <div className={styles.dashboard}>
//         <h1 className={styles.title}>Dashboard</h1>
//         <p className={styles.welcome}>Welcome back, {user?.name}!</p>
        
//         {error && (
//           <div className={styles.error}>
//             <p>{error}</p>
//             <button onClick={fetchProducts} className="btn btn-primary">
//               Try Again
//             </button>
//           </div>
//         )}
        
//         <div className={styles.stats}>
//           <div className={styles.statCard}>
//             <h3>Total Products</h3>
//             <p className={styles.statNumber}>{products.length}</p>
//           </div>
//           <div className={styles.statCard}>
//             <h3>Your Role</h3>
//             <p className={styles.statRole}>{user?.role}</p>
//           </div>
//         </div>
        
//         <div className={styles.productsSection}>
//           <h2>Products</h2>
//           {products.length === 0 && !error ? (
//             <div className={styles.noProducts}>
//               <p>No products found.</p>
//             </div>
//           ) : (
//             <div className={styles.productsGrid}>
//               {products.map((product) => (
//                 <div key={product.id} className={styles.productCard}>
//                   <h3>{product.name}</h3>
//                   <p>{product.description}</p>
//                   <p className={styles.price}>${product.price}</p>
//                   {/* Safe check for created_by_name */}
//                   {product.created_by_name && (
//                     <p className={styles.creator}>Created by: {product.created_by_name}</p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '../../../types';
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
      const response = await fetch('/api/products');
      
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

  if (loading) {
    return (
      <div className="container">
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className={styles.dashboard}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.welcome}>Welcome, {user?.name}!</p>
        
        {/* ... rest of the dashboard code ... */}
      </div>
    </div>
  );
}