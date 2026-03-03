import React, { createContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import publicApi from "../api/publicApi";

// ✅ Typage minimal du contexte
type AuthContextType = {
  user: any | null;
  role: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<any | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadCurrentUser();
  }, []);

  async function loadCurrentUser(): Promise<void> {
    try {
      const token = await AsyncStorage.getItem("authToken");

      if (!token) {
        setIsAuthenticated(false);
        setUser(null);
        setRole(null);
        setLoading(false);
        return;
      }

      const isValid = await publicApi.verifyToken(token);
      if (!isValid) {
        await AsyncStorage.removeItem("authToken");
        setIsAuthenticated(false);
        setUser(null);
        setRole(null);
        setLoading(false);
        return;
      }

      const res = await publicApi.getCurrentUser(token);
      setUser(res.user);
      setRole(res.user.role);
      setIsAuthenticated(true);
    } catch (error) {
      console.error("Auth Error:", error);
      await AsyncStorage.removeItem("authToken");
      setIsAuthenticated(false);
      setUser(null);
      setRole(null);
    } finally {
      setLoading(false);
    }
  }

  async function logout(): Promise<void> {
    try {
      const token = await AsyncStorage.getItem("authToken");
      if (token) {
        await publicApi.logout();
      }
    } catch (e) {
      // ignore
    } finally {
      await AsyncStorage.removeItem("authToken");
      await AsyncStorage.removeItem("user");
      setUser(null);
      setRole(null);
      setIsAuthenticated(false);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        loading,
        logout,
        refreshAuth: loadCurrentUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;
