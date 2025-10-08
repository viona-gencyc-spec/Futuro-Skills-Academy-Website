import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated (you can implement your own logic here)
    const userToken = localStorage.getItem('user_token');
    if (userToken) {
      setIsAuthenticated(true);
    }
    
    setIsLoading(false);
  }, []);

  const login = () => {
    // Implement your login logic here
    // For now, just set a dummy token
    localStorage.setItem('user_token', 'dummy_token');
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('user_token');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{
      isAuthenticated,
      isLoading,
      login,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};