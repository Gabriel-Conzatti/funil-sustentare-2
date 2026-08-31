import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  // Restaura sessao a partir do localStorage no primeiro render
  useEffect(() => {
    const token = localStorage.getItem('token');
    const salvo = localStorage.getItem('usuario');
    if (token && salvo) {
      try {
        setUsuario(JSON.parse(salvo));
      } catch {
        localStorage.removeItem('usuario');
      }
    }
    setCarregando(false);
  }, []);

  const login = useCallback(async (email, senha) => {
    const { data } = await authAPI.login(email, senha);
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data.usuario));
    setUsuario(data.usuario);
    return data.usuario;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authAPI.logout();
    } catch {
      // logout local acontece mesmo se a chamada falhar
    }
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setUsuario(null);
  }, []);

  const isAdmin = usuario?.role === 'admin';

  return (
    <AuthContext.Provider value={{ usuario, carregando, login, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
