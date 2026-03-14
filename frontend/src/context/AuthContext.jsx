import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, userInfo: action.payload, loading: false };
    case 'LOGOUT':
      return { ...state, userInfo: null, loading: false };
    case 'UPDATE_PROFILE':
      return { ...state, userInfo: action.payload };
    default:
      return state;
  }
};

const initialState = {
  userInfo: localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : null,
  loading: false,
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = (userData) => {
    localStorage.setItem('userInfo', JSON.stringify(userData));
    dispatch({ type: 'LOGIN', payload: userData });
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    dispatch({ type: 'LOGOUT' });
  };

  const updateProfile = (userData) => {
    localStorage.setItem('userInfo', JSON.stringify(userData));
    dispatch({ type: 'UPDATE_PROFILE', payload: userData });
  };

  return (
    <AuthContext.Provider
      value={{
        userInfo: state.userInfo,
        loading: state.loading,
        login,
        logout,
        updateProfile,
        isAdmin: state.userInfo?.role === 'admin',
        isAuthenticated: !!state.userInfo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
