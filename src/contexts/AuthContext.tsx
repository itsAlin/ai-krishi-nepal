import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  farmSize: string;
  farmSizeUnit: string;
  primaryCrop: string;
  plan: "free" | "premium" | "business";
  avatar: string;
  joinedAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (data: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    farmSize: string;
    farmSizeUnit: string;
    primaryCrop: string;
    password: string;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// Simulated user database (in production, this would be Supabase/backend)
function getUsers(): Record<string, { user: User; password: string }> {
  try {
    return JSON.parse(localStorage.getItem("krishi_users") || "{}");
  } catch {
    return {};
  }
}

function saveUsers(users: Record<string, { user: User; password: string }>) {
  localStorage.setItem("krishi_users", JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const stored = localStorage.getItem("krishi_current_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("krishi_current_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));

    const users = getUsers();
    const entry = users[email.toLowerCase()];

    if (!entry) {
      return { success: false, error: "No account found with this email. Please sign up first." };
    }

    if (entry.password !== password) {
      return { success: false, error: "Incorrect password. Please try again." };
    }

    setUser(entry.user);
    localStorage.setItem("krishi_current_user", JSON.stringify(entry.user));
    return { success: true };
  };

  const signup = async (data: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    farmSize: string;
    farmSizeUnit: string;
    primaryCrop: string;
    password: string;
  }): Promise<{ success: boolean; error?: string }> => {
    await new Promise(r => setTimeout(r, 1000));

    const users = getUsers();
    const emailLower = data.email.toLowerCase();

    if (users[emailLower]) {
      return { success: false, error: "An account with this email already exists. Please login instead." };
    }

    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      location: data.location || "Nepal",
      farmSize: data.farmSize || "",
      farmSizeUnit: data.farmSizeUnit || "",
      primaryCrop: data.primaryCrop || "",
      plan: "free",
      avatar: data.fullName.charAt(0).toUpperCase(),
      joinedAt: new Date().toISOString(),
    };

    users[emailLower] = { user: newUser, password: data.password };
    saveUsers(users);

    setUser(newUser);
    localStorage.setItem("krishi_current_user", JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("krishi_current_user");
  };

  const updateUser = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem("krishi_current_user", JSON.stringify(updated));

    // Also update in the users database
    const users = getUsers();
    const emailLower = user.email.toLowerCase();
    if (users[emailLower]) {
      users[emailLower].user = updated;
      saveUsers(users);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
