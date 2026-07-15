"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, ArrowRight, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button, Input } from "@/components/ui";
import { authClient } from "@/lib/auth-client";
import { Select } from "@/components/Select";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "instructor">("student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all input fields.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setIsLoading(true);

    try {
      const { data, error: authError } = await authClient.signUp.email({
        email,
        password,
        name,
        role,
      });

      if (authError) {
        setError(authError.message || "Failed to create account.");
        setIsLoading(false);
        return;
      }

      router.push("/courses");
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950 px-4 transition-colors duration-300">
      
      {/* Outer Card Wrapper */}
      <div className="w-full max-w-md border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)] rounded-2xl">
        
        {/* Branding Logo */}
        <div className="flex flex-col items-center gap-2 mb-6 text-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white transition-transform group-hover:scale-105">
              <GraduationCap className="h-6 w-6" />
            </div>
            <span className="font-sans font-bold text-2xl tracking-tight text-slate-900 dark:text-white">
              Gradian<span className="text-brand">.</span>
            </span>
          </Link>
          <h2 className="text-xl font-bold text-slate-950 dark:text-white mt-4">Create your account</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sign up to track milestones and submit assignments.
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6 flex items-start gap-2.5 rounded-lg bg-danger/10 border border-danger/25 p-3 text-xs font-semibold text-danger">
            <AlertCircle className="h-4.5 w-4.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
              Full Name
            </label>
            <Input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
              Email Address
            </label>
            <Input
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
              Account Role
            </label>
            <Select
              value={role}
              onChange={(val) => setRole(val as "student" | "instructor")}
              options={[
                { label: "Student Profile (Access Curricula)", value: "student" },
                { label: "Instructor Profile (Publish & Manage)", value: "instructor" },
              ]}
              placeholder="Account Role"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
              Password
            </label>
            <div className="relative flex items-center">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-slate-400 focus:outline-none hover:text-slate-600 cursor-pointer z-10"
              >
                {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            isPending={isLoading}
            className="w-full font-bold h-10 mt-2 cursor-pointer"
          >
            Create Account
            {!isLoading && <ArrowRight className="h-4 w-4 ml-1.5" />}
          </Button>
        </form>

        {/* Login Link */}
        <div className="mt-8 text-center text-xs text-slate-500 dark:text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-brand hover:underline">
            Sign In
          </Link>
        </div>

      </div>

    </div>
  );
}
