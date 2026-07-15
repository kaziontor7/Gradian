"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export interface User {
  id: string;
  name: string;
  email: string;
  role?: "student" | "instructor";
}

export interface Course {
  _id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  price: string;
  duration: string;
  rating: number;
  location: string;
  difficulty: "Foundations" | "Intermediate" | "Advanced";
  imageUrl: string;
  instructor: string;
  instructorId?: string;
  prerequisites: string[];
}

export interface Enrollment {
  _id: string;
  userId: string;
  courseId: string;
  enrolledAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  courses: Course[];
  fetchCourses: () => Promise<void>;
  enrollments: Enrollment[];
  fetchEnrollments: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  
  const [courses, setCourses] = useState<Course[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  const fetchCourses = async () => {
    try {
      const res = await fetch("/api/courses");
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      }
    } catch (error) {
      console.error("Failed to fetch courses:", error);
    }
  };

  const fetchEnrollments = async () => {
    try {
      const res = await fetch("/api/enrollments");
      if (res.ok) {
        const data = await res.json();
        setEnrollments(data);
      }
    } catch (error) {
      console.error("Failed to fetch enrollments:", error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCourses();
    if (session) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchEnrollments();
    }
  }, [session]);

  const logout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        user: session?.user as User | null,
        isLoggedIn: !!session?.user,
        isLoading: isPending,
        courses,
        fetchCourses,
        enrollments,
        fetchEnrollments,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
