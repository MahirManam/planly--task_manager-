import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { loginUser, registerUser, fetchCurrentUser } from "../api/auth";

const AuthContext = createContext(null);

const TOKEN_KEY = "ledger_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadUser = useCallback(async () => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      setLoading(false);
      return;
    }
    try {
      const me = await fetchCurrentUser();
      setUser(me);
    } catch (err) {
      // token invalid or expired
      localStorage.removeItem(TOKEN_KEY);
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const login = async ({ username, password }) => {
    setError(null);
    const { token: newToken } = await loginUser({ username, password });
    localStorage.setItem(TOKEN_KEY, newToken);
    setToken(newToken);
    const me = await fetchCurrentUser();
    setUser(me);
    return me;
  };

  const register = async ({ name, username, password, email }) => {
    setError(null);
    const newUser = await registerUser({ name, username, password, email });
    return newUser;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    error,
    isAuthenticated: Boolean(token && user),
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
