import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState('user'); 

  useEffect(() => {
    // Mocking an instant login for portfolio showcase
    setTimeout(() => {
      setCurrentUser({
        uid: 'mock-local-user-123',
        email: 'portfolio@example.com'
      });
      setUserRole('user');
      setLoading(false);
    }, 500); // Small delay to simulate loading
  }, []);

  const value = {
    currentUser,
    userRole
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading ? children : (
        <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
          Loading Portfolio App...
        </div>
      )}
    </AuthContext.Provider>
  );
}
