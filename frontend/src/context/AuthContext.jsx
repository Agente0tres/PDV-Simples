import { useState } from 'react';
import { AuthContext } from './AuthContextDefinition.jsx';
import api from '../services/api.jsx';

export { AuthContext } from './AuthContextDefinition.jsx';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('pdv_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const loading = false;
  const login = async (username, password) => {
    const res = await api.post('/auth/login', { username, password });
    const loggedUser = res.data?.user;
    if (!loggedUser) {
      throw new Error('Usuário ou senha inválidos');
    }
    localStorage.setItem('pdv_user', JSON.stringify(loggedUser));
    setUser(loggedUser);
    return loggedUser;
  };
  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {}
    localStorage.removeItem('pdv_user');
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
