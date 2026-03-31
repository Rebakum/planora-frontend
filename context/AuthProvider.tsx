"use client";

import { createContext, useEffect, useState } from "react";
import api from "../lib/api";

export const AuthContext = createContext<any>(null);

export default function AuthProvider({ children }: any) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const getMe = async () => {
    try {
      const res = await api.get("/users/me");
      setUser(res.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  // 🔐 login
  const login = async (data: any) => {
    const res = await api.post("/auth/login", data);
    localStorage.setItem("accessToken", res.data.accessToken);
    await getMe();
  };

  // 🔐 register
  const register = async (data: any) => {
    await api.post("/auth/register", data);
  };

  // 🔐 logout
  const logout = () => {
    localStorage.removeItem("accessToken");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}