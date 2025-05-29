"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { v4 as uuidv4 } from "uuid";

type UserRole = "student" | "admin";

type User = {
  id: string;
  username: string;
  name: string;
  email?: string;
  role: UserRole;
};

type Student = {
  id: string;
  username: string;
  name: string;
  email: string;
  role: "student";
};

type NewStudent = {
  username: string;
  name: string;
  email: string;
  password: string;
};

type AuthContextType = {
  user: User | null;
  students: Student[];
  login: (username: string, password: string, role: UserRole, remember: boolean) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isLoading: boolean;
  updateUser: (userData: Partial<User>) => void;
  addStudent: (student: NewStudent) => Promise<void>;
  removeStudent: (studentId: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS = {
  students: [
    { id: "1", username: "kaiwalya", password: "kaiwalya123", name: "Kaiwalya Koparkar", email: "kaiwalya@example.com", role: "student" as const },
    { id: "2", username: "shreyash", password: "shreyash123", name: "Shreyash Patil", email: "shreyash@example.com", role: "student" as const },
    { id: "3", username: "mihir", password: "mihir123", name: "Mihir Panchal", email: "mihir@example.com", role: "student" as const },
  ],
  admins: [
    { id: "admin1", username: "admin", password: "admin123", name: "Admin User", email: "admin@example.com", role: "admin" as const },
  ],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [mockUsers, setMockUsers] = useState(MOCK_USERS);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const storedUser = localStorage.getItem("quiznetUser") || sessionStorage.getItem("quiznetUser");
    if (storedUser) setUser(JSON.parse(storedUser));
    
    const storedMockUsers = localStorage.getItem("quiznetMockUsers");
    if (storedMockUsers) setMockUsers(JSON.parse(storedMockUsers));

    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const isLoginPage = pathname === "/login";
      if (!user && !isLoginPage) router.replace("/login");
      else if (user && isLoginPage) router.replace("/dashboard");
    }
  }, [user, isLoading, pathname, router]);

  const login = async (username: string, password: string, role: UserRole, remember: boolean) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const userList = role === "admin" ? mockUsers.admins : mockUsers.students;
    const foundUser = userList.find((u) => u.username === username && u.password === password);

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      const storage = remember ? localStorage : sessionStorage;
      storage.setItem("quiznetUser", JSON.stringify(userWithoutPassword));
      router.push("/dashboard");
      return { success: true };
    }

    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("quiznetUser");
    sessionStorage.removeItem("quiznetUser");
    router.replace("/login");
  };

  const updateUser = (userData: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem("quiznetUser", JSON.stringify(updatedUser));
  };

  const addStudent = async (newStudent: NewStudent) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (mockUsers.students.some((s) => s.username === newStudent.username)) throw new Error("Username already exists");
    const student = { id: uuidv4(), ...newStudent, role: "student" as const };
    setMockUsers((prev) => ({ ...prev, students: [...prev.students, student] }));
  };

  const removeStudent = async (studentId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setMockUsers((prev) => ({ ...prev, students: prev.students.filter((s) => s.id !== studentId) }));
  };

  return (
    <AuthContext.Provider value={{ user, students: mockUsers.students, login, logout, isLoading, updateUser, addStudent, removeStudent }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
