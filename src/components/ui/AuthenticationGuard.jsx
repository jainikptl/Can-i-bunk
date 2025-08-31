import React, { createContext, useContext, useState, useEffect } from 'react';
import { useLocation, Navigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthenticationGuard');
  }
  return context;
};

const AuthenticationGuard = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const location = useLocation();

  // Mock authentication check - replace with real authentication logic
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        // Simulate API call to check authentication
        const token = localStorage.getItem('authToken');
        const userData = localStorage.getItem('userData');
        
        if (token && userData) {
          setIsAuthenticated(true);
          setUser(JSON.parse(userData));
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } catch (error) {
        console.error('Authentication check failed:', error);
        setIsAuthenticated(false);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (credentials) => {
    try {
      setIsLoading(true);
      
      // Mock login API call - replace with real authentication
      const mockUser = {
        id: '1',
        name: 'Alex Johnson',
        email: credentials?.email || 'alex.johnson@university.edu',
        studentId: 'CS2021001',
        course: 'Computer Science',
        year: '3rd Year',
        avatar: null
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      localStorage.setItem('authToken', mockToken);
      localStorage.setItem('userData', JSON.stringify(mockUser));
      
      setIsAuthenticated(true);
      setUser(mockUser);
      
      return { success: true, user: mockUser };
    } catch (error) {
      console.error('Login failed:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setIsLoading(true);
      
      // Mock registration API call - replace with real authentication
      const newUser = {
        id: Date.now()?.toString(),
        name: userData?.name,
        email: userData?.email,
        studentId: userData?.studentId,
        course: userData?.course,
        year: userData?.year,
        avatar: null
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1200));
      
      localStorage.setItem('authToken', mockToken);
      localStorage.setItem('userData', JSON.stringify(newUser));
      
      setIsAuthenticated(true);
      setUser(newUser);
      
      return { success: true, user: newUser };
    } catch (error) {
      console.error('Registration failed:', error);
      return { success: false, error: 'Registration failed. Please try again.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      
      // Clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      
      // Simulate API call to invalidate token
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setIsAuthenticated(false);
      setUser(null);
      
      return { success: true };
    } catch (error) {
      console.error('Logout failed:', error);
      // Still clear local state even if API call fails
      setIsAuthenticated(false);
      setUser(null);
      return { success: false, error: 'Logout failed, but you have been signed out locally.' };
    } finally {
      setIsLoading(false);
    }
  };

  const updateUser = (updatedUserData) => {
    const newUserData = { ...user, ...updatedUserData };
    setUser(newUserData);
    localStorage.setItem('userData', JSON.stringify(newUserData));
  };

  const authValue = {
    isAuthenticated,
    isLoading,
    user,
    login,
    register,
    logout,
    updateUser
  };

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center animate-pulse">
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Protected routes - redirect to login if not authenticated
  const protectedRoutes = ['/dashboard', '/timetable-management', '/calendar-view', '/attendance-analytics', '/ai-chat-companion'];
  const isProtectedRoute = protectedRoutes?.includes(location?.pathname);

  if (isProtectedRoute && !isAuthenticated) {
    return <Navigate to="/login-register" replace />;
  }

  // Redirect authenticated users away from login page
  if (location?.pathname === '/login-register' && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <AuthContext.Provider value={authValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthenticationGuard;