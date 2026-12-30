import { createContext, useContext, useEffect, useState } from "react";
import {
  apiRequest,
  clearTokens,
  getAccessToken,
  setTokens,
} from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadCurrentUser() {
    if (!getAccessToken()) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const me = await apiRequest("/auth/me/");
      setUser(me);
    } catch {
      clearTokens();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCurrentUser();
  }, []);

  async function login(username, password) {
    const data = await apiRequest("/auth/login/", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    });
    setTokens(data.access, data.refresh);
    const me = await apiRequest("/auth/me/");
    setUser(me);
    return me;
  }

  async function register(payload) {
    return apiRequest("/auth/register/", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  }

  function logout() {
    clearTokens();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
