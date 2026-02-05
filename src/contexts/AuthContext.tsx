import React, { createContext, useContext, useState, useEffect } from "react";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "Admin" | "Developer" | "Designer" | "Manager";
  avatar: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (user: Omit<AuthUser, "id">) => boolean;
  canAccessRoute: (requiredRoles: string[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  // Initialize auth from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Failed to load user from localStorage:", err);
      }
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    try {
      const users = JSON.parse(
        localStorage.getItem("users") || "[]",
      ) as AuthUser[];
      const foundUser = users.find(
        (u) => u.email === email && u.password === password,
      );

      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        localStorage.setItem(
          "authToken",
          `token_${foundUser.id}_${Date.now()}`,
        );
        return true;
      }
      return false;
    } catch (err) {
      console.error("Login error:", err);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
    localStorage.removeItem("authToken");
  };

  const register = (userData: Omit<AuthUser, "id">): boolean => {
    try {
      const users = JSON.parse(
        localStorage.getItem("users") || "[]",
      ) as AuthUser[];

      // Check if user already exists
      if (users.some((u) => u.email === userData.email)) {
        return false;
      }

      const newUser: AuthUser = {
        ...userData,
        id: `user_${Date.now()}`,
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      // Auto-login after registration
      setUser(newUser);
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      localStorage.setItem("authToken", `token_${newUser.id}_${Date.now()}`);

      return true;
    } catch (err) {
      console.error("Registration error:", err);
      return false;
    }
  };

  const canAccessRoute = (requiredRoles: string[]): boolean => {
    if (!user) return false;
    return requiredRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        canAccessRoute,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
