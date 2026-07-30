"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { api, getToken, setToken, clearToken } from "@/lib/api";

interface User {
  id: number;
  username: string;
  nickname: string;
  avatar: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string, nickname: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: false,
  login: async () => {},
  register: async () => {},
  logout: () => {},
  refreshProfile: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const refreshProfile = useCallback(async () => {
    const token = getToken();
    if (!token) return;
    try {
      const data = await api("/auth/profile", {
        headers: { Authorization: token },
      });
      setUser(data);
    } catch {
      clearToken();
      setUser(null);
    }
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    setLoading(true);
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });
      setToken(data.token);
      setUser({ id: data.id, username: data.username, nickname: data.nickname, avatar: data.avatar });
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (username: string, password: string, nickname: string) => {
    setLoading(true);
    try {
      const data = await api("/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, password, nickname }),
      });
      setToken(data.token);
      setUser({ id: data.id, username: data.username, nickname: data.nickname, avatar: "" });
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
