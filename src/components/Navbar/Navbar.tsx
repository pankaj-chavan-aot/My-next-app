// // 'use client';

// // import { useEffect, useState } from 'react';
// // import Link from 'next/link';
// // import { useRouter } from 'next/navigation';
// // import styles from './navbar.module.css';

// // export default function Navbar() {
// //   const [user, setUser] = useState<any>(null);
// //   const router = useRouter();

// //   useEffect(() => {
// //     const userData = localStorage.getItem('user');
// //     if (userData) {
// //       setUser(JSON.parse(userData));
// //     }
// //   }, []);

// //   const handleLogout = async () => {
// //     try {
// //       await fetch('/api/auth/logout', { method: 'POST' });
// //       localStorage.removeItem('user');
// //       setUser(null);
// //       router.push('/login');
// //     } catch (error) {
// //       console.error('Logout error:', error);
// //     }
// //   };

// //   return (
// //     <nav className={styles.navbar}>
// //       <div className="container">
// //         <div className={styles.navContent}>
// //           <Link href="/" className={styles.logo}>
// //             MyApp
// //           </Link>
          
// //           <div className={styles.navLinks}>
// //             {user ? (
// //               <>
// //                 <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
// //                 {user.role === 'admin' && (
// //                   <Link href="/admin" className={styles.navLink}>Admin</Link>
// //                 )}
// //                 <span className={styles.welcomeText}>Welcome, {user.name}</span>
// //                 <button onClick={handleLogout} className={styles.logoutBtn}>
// //                   Logout
// //                 </button>
// //               </>
// //             ) : (
// //               <>
// //                 <Link href="/login" className={styles.navLink}>Login</Link>
// //                 <Link href="/register" className={styles.navLink}>Register</Link>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       </div>
// //     </nav>
// //   );
// // }




// 'use client';

// import { useEffect, useState } from 'react';
// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import styles from './navbar.module.css';

// export default function Navbar() {
//   const [user, setUser] = useState<any>(null);
//   const router = useRouter();

//   useEffect(() => {
//     const userData = localStorage.getItem('user');
//     if (userData) {
//       setUser(JSON.parse(userData));
//     }
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await fetch('/api/auth/logout', { method: 'POST' });
//       localStorage.removeItem('user');
//       setUser(null);
//       router.push('/');
//     } catch (error) {
//       console.error('Logout error:', error);
//     }
//   };

//   return (
//     <nav className={styles.navbar}>
//       <div className="container">
//         <div className={styles.navContent}>
//           {/* Logo - Home Link */}
//           <Link href="/" className={styles.logo}>
//             MyApp
//           </Link>
          
//           <div className={styles.navLinks}>
//             {/* Always show Home link */}
//             <Link href="/" className={styles.navLink}>Home</Link>
            
//             {user ? (
//               <>
//                 {/* Show Dashboard for logged in users */}
//                 <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
                
//                 {/* Show Admin link only for admin users */}
//                 {user.role === 'admin' && (
//                   <Link href="/admin" className={styles.navLink}>Admin</Link>
//                 )}
                
//                 {/* User welcome message and logout */}
//                 <span className={styles.welcomeText}>Welcome, {user.name}</span>
//                 <button onClick={handleLogout} className={styles.logoutBtn}>
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 {/* Show Login and Register for non-logged in users */}
//                 <Link href="/login" className={styles.navLink}>Login</Link>
//                 <Link href="/register" className={styles.navLink}>Register</Link>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }


'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './navbar.module.css';

interface UserState {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function Navbar() {
  const [user, setUser] = useState<UserState | null>(null);
  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = async () => {
    try {
      // Call logout API
      await fetch('/api/auth/logout', { method: 'POST' });
      
      // Clear local storage
      localStorage.removeItem('user');
      setUser(null);
      
      // Redirect to home page using window.location
      window.location.href = '/';
    } catch (error) {
      console.error('Logout error:', error);
      // Fallback: clear storage and redirect
      localStorage.removeItem('user');
      window.location.href = '/';
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className="container">
        <div className={styles.navContent}>
          <Link href="/" className={styles.logo}>
            MyApp
          </Link>
          
          <div className={styles.navLinks}>
            <Link href="/" className={styles.navLink}>Home</Link>
            
            {user ? (
              <>
                <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
                
                {user.role === 'admin' && (
                  <Link href="/admin" className={styles.navLink}>Admin</Link>
                )}
                
                <span className={styles.welcomeText}>Welcome, {user.name}</span>
                <button onClick={handleLogout} className={styles.logoutBtn}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className={styles.navLink}>Login</Link>
                <Link href="/register" className={styles.navLink}>Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}