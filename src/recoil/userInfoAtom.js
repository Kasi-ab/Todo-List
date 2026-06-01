import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [userInfo, setUserInfo] = useState(null);

  const login = useCallback((user) => {
    setUserInfo(user);
  }, []);

  const logout = useCallback(() => {
    setUserInfo(null);
  }, []);

  const value = useMemo(
    () => ({ userInfo, login, logout, isAuthenticated: userInfo !== null }),
    [userInfo, login, logout]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUserInfo() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUserInfo must be used within UserProvider');
  return ctx;
}
