import React, { createContext, useState, useEffect } from 'react';
import { getLocalStorage, setLocalStorage } from '../Util/LocalStorage';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Only initialize mock data if it does not exist already
    if (!localStorage.getItem('employees') || !localStorage.getItem('admin')) {
        setLocalStorage();
    }
    const { employees } = getLocalStorage();
    setUserData({ employees });
  }, []);

  return (
    <AuthContext.Provider value={[userData, setUserData]}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;