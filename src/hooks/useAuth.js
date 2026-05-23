import { createContext, useContext, useState, useEffect } from 'react';
import { apiLogin, apiRegister } from '../services/api';

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const u = localStorage.getItem('wave_user');
      if (u && u !== 'undefined' && u !== 'null') setUser(JSON.parse(u));
    } catch (e) { localStorage.clear(); }
  }, []);

  async function login(email, password) {
    const data = await apiLogin(email, password);
    if (data.error) throw new Error(data.error);
    localStorage.setItem('wave_token', data.token);
    localStorage.setItem('wave_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  async function register(username, email, password) {
    const data = await apiRegister(username, email, password);
    if (data.error) throw new Error(data.error);
    localStorage.setItem('wave_token', data.token);
    localStorage.setItem('wave_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.clear();
    setUser(null);
  }

  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);
