// import Link from 'next/link';
// import styles from './page.module.css';

// export default function Home() {
//   return (
//     <div className="container">
//       <div className={styles.hero}>
//         <h1 className={styles.title}>Welcome to My Next.js App</h1>
//         <p className={styles.description}>
//           A complete CRUD application with authentication and admin dashboard
//         </p>
//         <div className={styles.buttons}>
//           <Link href="/register" className="btn btn-primary">
//             Get Started
//           </Link>
//           <Link href="/login" className="btn">
//             Login
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }


import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className="container">
      <div className={styles.hero}>
        <h1 className={styles.title}>Welcome to My Next.js App</h1>
        <p className={styles.description}>
          A complete CRUD application with authentication and admin dashboard
        </p>
        
        {/* Check if user is logged in */}
        <div className={styles.buttons}>
          <Link href="/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
          <Link href="/login" className="btn">
            Login
          </Link>
          <Link href="/register" className="btn">
            Register
          </Link>
        </div>

        {/* Features Section */}
        <div className={styles.features}>
          <h2>Features</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <h3>🔐 Authentication</h3>
              <p>Secure login and registration system with JWT tokens</p>
            </div>
            <div className={styles.featureCard}>
              <h3>👨‍💼 Admin Dashboard</h3>
              <p>Complete admin panel for user and product management</p>
            </div>
            <div className={styles.featureCard}>
              <h3>📦 CRUD Operations</h3>
              <p>Create, Read, Update, Delete operations for products</p>
            </div>
            <div className={styles.featureCard}>
              <h3>🎨 Modern UI</h3>
              <p>Beautiful and responsive design with CSS Modules</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}