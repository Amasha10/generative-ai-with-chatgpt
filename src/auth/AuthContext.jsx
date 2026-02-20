import React, { createContext, useContext, useMemo, useState } from "react";
import { setAccessToken, clearAccessToken, getAccessToken } from "../lib/authStorage";
import { apiFetch } from "../lib/apiClient";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthed, setIsAuthed] = useState(Boolean(getAccessToken()));

  async function login({ email, password, remember }) {
    const data = await apiFetch("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });

    const token = data?.accessToken;
    if (!token) throw new Error("Missing accessToken");

    setAccessToken(token, remember);
    setUser(data?.user || { email });
    setIsAuthed(true);
  }

  function logout() {
    clearAccessToken();
    setUser(null);
    setIsAuthed(false);
  }

  const value = useMemo(
    () => ({ user, isAuthed, login, logout }),
    [user, isAuthed]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}