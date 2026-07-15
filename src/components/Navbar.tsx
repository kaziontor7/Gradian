"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, GraduationCap, LogOut, Plus, Settings, User, Sun, Moon } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui";
import { useTheme } from "@/context/ThemeContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  const loggedOutRoutes = [
    { name: "Explore Courses", href: "/courses" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const instructorRoutes = [
    { name: "Explore Courses", href: "/courses" },
    { name: "Add Course", href: "/items/add" },
    { name: "Manage Courses", href: "/items/manage" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const studentRoutes = [
    { name: "Explore Courses", href: "/courses" },
    { name: "My Bookings", href: "/items/manage" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const activeRoutes = useMemo(() => {
    if (!isLoggedIn) return loggedOutRoutes;
    return user?.role === "instructor" ? instructorRoutes : studentRoutes;
  }, [isLoggedIn, user]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-zinc-950/80 transition-colors">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white transition-transform group-hover:scale-105">
            <GraduationCap className="h-5 w-5" />
          </div>
          <span className="font-sans font-bold text-xl tracking-tight text-slate-900 dark:text-white">
            Gradian<span className="text-brand">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {activeRoutes.map((route) => (
            <Link
              key={route.name}
              href={route.href}
              className="text-sm font-medium text-slate-600 hover:text-brand dark:text-slate-300 dark:hover:text-white transition-colors"
            >
              {route.name}
            </Link>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-550 dark:text-slate-400 cursor-pointer transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
          </button>
          {isLoggedIn && user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col text-right">
                <span className="text-xs font-bold text-slate-900 dark:text-white">{user.name}</span>
                <span className="text-[10px] font-mono text-slate-400 capitalize">{user.role}</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-brand/10 border border-brand/20 dark:bg-brand/20 text-brand flex items-center justify-center font-bold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <Button
                size="sm"
                variant="danger"
                className="font-semibold text-xs h-8 cursor-pointer"
                onPress={handleLogout}
              >
                <LogOut className="h-3.5 w-3.5 mr-1" />
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-sm font-medium text-slate-700 hover:text-brand dark:text-slate-300 dark:hover:text-white h-9 cursor-pointer border-transparent"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  size="sm"
                  className="bg-brand text-white font-semibold shadow-sm hover:bg-brand-hover h-9 cursor-pointer"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-550 dark:text-slate-400 cursor-pointer transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="h-4.5 w-4.5" /> : <Sun className="h-4.5 w-4.5" />}
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50 cursor-pointer"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-200 bg-slate-50 px-4 py-4 dark:border-slate-800 dark:bg-zinc-950 animate-fadeIn">
          <nav className="flex flex-col gap-3">
            {activeRoutes.map((route) => (
              <Link
                key={route.name}
                href={route.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-slate-700 hover:text-brand dark:text-slate-300 dark:hover:text-white py-1"
              >
                {route.name}
              </Link>
            ))}
            <hr className="my-2 border-slate-200 dark:border-slate-800" />
            {isLoggedIn && user ? (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 py-2">
                  <div className="h-10 w-10 rounded-full bg-brand/10 border border-brand/20 dark:bg-brand/20 text-brand flex items-center justify-center font-bold text-sm">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-950 dark:text-white">{user.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{user.email}</div>
                  </div>
                </div>
                 <Button
                   variant="danger"
                   className="w-full font-semibold cursor-pointer"
                   onPress={() => {
                     setIsOpen(false);
                     handleLogout();
                   }}
                 >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 pt-2">
                <Link href="/login" onClick={() => setIsOpen(false)} className="w-full">
                   <Button
                     variant="ghost"
                     className="w-full text-center text-base font-medium text-slate-700 dark:text-slate-300 py-2 hover:text-brand cursor-pointer border-transparent"
                   >
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setIsOpen(false)} className="w-full">
                  <Button
                    className="w-full bg-brand text-white font-semibold cursor-pointer"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
