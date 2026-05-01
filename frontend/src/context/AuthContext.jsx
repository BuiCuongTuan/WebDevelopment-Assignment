import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null means not logged in
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const login = (email, password) => {
    // Mock login logic
    if (email === 'admin@company.com') {
      setUser({ id: 1, name: 'Admin', email, role: 'admin', avatar: 'https://ui-avatars.com/api/?name=Admin&background=random' });
    } else {
      setUser({ id: 2, name: 'Khách hàng', email, role: 'customer', avatar: 'https://ui-avatars.com/api/?name=Khach+Hang&background=random' });
    }
    setIsAuthModalOpen(false);
  };

  const register = (name, email, password) => {
    // Mock register logic
    setUser({ id: 3, name, email, role: 'customer', avatar: `https://ui-avatars.com/api/?name=${name}&background=random` });
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (newData) => {
    setUser(prev => ({ ...prev, ...newData }));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, updateProfile, isAuthModalOpen, setIsAuthModalOpen }}>
      {children}
    </AuthContext.Provider>
  );
};
