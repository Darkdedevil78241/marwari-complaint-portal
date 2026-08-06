"use client";

import { useState, useEffect, useCallback, createContext, useContext, type ReactNode } from "react";

interface UserData {
  userId: number;
  email: string;
  name: string;
  role: string;
}

interface UserContextType {
  user: UserData | null;
  isLoading: boolean;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const UserContext = createContext<UserContextType>({
  user: null,
  isLoading: true,
  logout: async () => {},
  refresh: async () => {},
});

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkUser = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/user-check");
      const data = await res.json();
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkUser();
  }, [checkUser]);

  const logout = async () => {
    await fetch("/api/auth/user-logout", { method: "POST" });
    setUser(null);
  };

  const refresh = async () => {
    await checkUser();
  };

  return (
    <UserContext.Provider value={{ user, isLoading, logout, refresh }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}