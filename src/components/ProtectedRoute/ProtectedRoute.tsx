'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: 'admin' | 'user';
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const userData = localStorage.getItem('user');
      
      if (!userData) {
        setIsAuthenticated(false);
        setLoading(false);
        router.push('/login');
        return;
      }

      const user = JSON.parse(userData);
      setIsAuthenticated(true);

      if (requiredRole && user.role !== requiredRole) {
        setIsAuthorized(false);
        setLoading(false);
        router.push('/dashboard');
        return;
      }

      setIsAuthorized(true);
      setLoading(false);
    };

    checkAuth();
  }, [router, requiredRole]);

  if (loading) {
    return (
      <div className="container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '50vh' 
        }}>
          <div>Loading...</div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || (requiredRole && !isAuthorized)) {
    return null;
  }

  return <>{children}</>;
}