"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Code2,
  Terminal,
  Award,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Pathfinder from "@/components/Pathfinder";
import FAQ from "@/components/FAQ";
import { CourseCard, CourseCardSkeleton } from "@/components/CourseCard";
import { Button } from "@/components/ui";

export default function Home() {
  const { courses } = useAuth();

  const isLoading = courses.length === 0;

  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const reviews = useMemo(() => [
    {
      initials: "JD",
      name: "John D.",
      action: "submitted Step 02",
      path: "Advanced Generic Mechanics",
      feedback: "Line 42: Avoid casting as 'any'. Use conditional type inference: T extends (...args: any[]) => infer R ? R : never",
      evaluator: "Staff Lead",
      time: "12m ago",
      lang: "typescript"
    },
    {
      initials: "SM",
      name: "Sophia M.",
      action: "submitted Step 04",
      path: "Contrast & Accessibility",
      feedback: "Layout: Increase contrast on secondary actions. Check foreground contrast ratio: #64748B on #FFFFFF is 3.1:1 (needs >= 4.5:1)",
      evaluator: "Lead Designer",
      time: "4m ago",
      lang: "layout"
    },
    {
      initials: "LK",
      name: "Liam K.",
      action: "submitted Step 01",
      path: "Dialogue Pacing & Hooks",
      feedback: "Dialogue: Hook is strong but pacing is too rapid. Insert beat action: 'Liam paused, tracing the rim of the cup.' before response.",
      evaluator: "Senior Editor",
      time: "8m ago",
      lang: "writing"
    }
  ], []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setActiveReviewIndex((prev) => (prev + 1) % reviews.length);
        setIsFading(false);
      }, 300);
    }, 4500);

    return () => clearInterval(timer);
  }, [reviews]);

  // Display the first 4 courses for the landing page grid
  const featuredCourses = courses.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      
      {/* 1. Frosted Glass Navbar */}
      <Navbar />

      {/* 2. Hero Section (Limited to 65% height on standard screens) */}
      <section className="relative w-full h-[65vh] min-h-[500px] max-h-[750px] flex items-center justify-center bg-transparent border-b border-slate-200/50 dark:border-slate-800/40 transition-colors overflow-hidden">
        {/* Modern grid layout background pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />
        
        {/* Soft atmospheric gradient glows */}
        <div className="absolute left-[8%] top-[15%] h-80 w-80 rounded-full bg-brand/5 dark:bg-brand/10 blur-3xl pointer-events-none" />
        <div className="absolute right-[12%] bottom-[10%] h-96 w-96 rounded-full bg-emerald-550/5 dark:bg-emerald-500/10 blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          
          {/* Hero Left Column (Copy & CTA) */}
          <div className="md:col-span-7 flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 dark:bg-brand/20 px-3 py-1 text-xs font-mono font-semibold text-brand">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              Human-Graded Curriculum
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl font-sans">
              Learn Skills. <br />
              <span className="text-brand">Build Competencies.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
              Accelerate your professional path. Gradian offers rigorous, project-first curricula in design, tech, business, and writing, evaluated manually by veteran experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-2">
              <Link href="/courses">
                <Button
                  className="bg-brand text-white font-semibold shadow-sm hover:bg-brand-hover h-11 px-6 rounded-lg cursor-pointer"
                >
                  Explore Curricula
                  <ArrowRight className="h-4 w-4 ml-1" />
                </Button>
              </Link>
              <Link href="#pathfinder">
                <Button
                  variant="outline"
                  className="border-slate-200 bg-white hover:bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-zinc-900 dark:text-slate-200 dark:hover:bg-zinc-800 h-11 px-6 rounded-lg cursor-pointer"
                >
                  View Pathfinder
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero Right Column (Interactive floating card preview) */}
          <div className="hidden md:col-span-5 md:flex justify-end relative items-center">
            <div className="relative w-80">
              {/* Stacked background card to create depth */}
              <div className="absolute inset-0 rounded-2xl border border-slate-200 bg-slate-100 dark:border-zinc-800 dark:bg-zinc-950 transform rotate-[4deg] translate-y-3 translate-x-3 pointer-events-none transition-colors duration-300 shadow-sm" />
              
              {/* Main active rotating reviewer feed card */}
              <div 
                className={`relative rounded-2xl border border-slate-150 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-[0_20px_50px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 hover:translate-x-0 cursor-default ${
                  isFading ? "opacity-0 scale-95 translate-y-1" : "opacity-100 scale-100 translate-y-0"
                }`}
              >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <span className="text-xs font-mono font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Live Review Feed</span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 absolute" />
                  <span className="text-[9px] font-mono font-bold text-emerald-600 dark:text-emerald-500 uppercase tracking-widest">Active</span>
                </span>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="h-8.5 w-8.5 rounded-full bg-brand/10 text-brand dark:bg-brand/20 flex items-center justify-center font-bold text-xs shrink-0 select-none">
                    {reviews[activeReviewIndex].initials}
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-850 dark:text-white">
                      {reviews[activeReviewIndex].name} <span className="font-medium text-slate-455 dark:text-slate-400">{reviews[activeReviewIndex].action}</span>
                    </div>
                    <div className="text-[10px] font-mono text-slate-450 mt-0.5 font-semibold">
                      {reviews[activeReviewIndex].path}
                    </div>
                  </div>
                </div>
                
                <div className="rounded-xl bg-slate-50 dark:bg-zinc-950 p-3.5 text-xs text-slate-600 dark:text-slate-350 font-mono leading-relaxed border border-slate-150/60 dark:border-slate-800/80">
                  <span className="text-brand font-bold">Review:</span> {reviews[activeReviewIndex].feedback}
                </div>
                
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-450">
                  <span className="font-semibold">Evaluator: {reviews[activeReviewIndex].evaluator}</span>
                  <span className="text-brand font-bold">{reviews[activeReviewIndex].time}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        </div>

        {/* Scroll flow indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
          <span className="text-[10px] font-mono tracking-widest uppercase text-slate-400">Scroll down</span>
          <div className="h-4 w-0.5 bg-slate-400 dark:bg-slate-600 animate-pulse" />
        </div>
      </section>

      {/* 3. Differentiator Pillars Section (Philosophy) */}
      <section className="w-full py-16 bg-transparent border-b border-slate-200/50 dark:border-slate-800/40 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Pillar 1 */}
            <div className="flex flex-col gap-3 p-4 rounded-xl hover:bg-slate-50/50 dark:hover:bg-zinc-900/30 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Expert Evaluation</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                No automatic multiple-choice test verification. Your deliverables are reviewed manually for composition, complexity, structural safety, and idiomatic standards.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="flex flex-col gap-3 p-4 rounded-xl hover:bg-slate-50/50 dark:hover:bg-zinc-900/30 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
                <Terminal className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Practical Sandbox Labs</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Work in fully equipped digital workspaces. Build database clusters, write narratives, or frame lighting directly inside sandboxed environments.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="flex flex-col gap-3 p-4 rounded-xl hover:bg-slate-50/50 dark:hover:bg-zinc-900/30 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Signed Competency Profiles</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Graduate with public, verifiable profiles that show completed benchmarks, project grades, reviewer logs, and skill dimensions.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Core Listing Section (Cards with Loading Skeleton Simulator) */}
      <section id="curricula" className="w-full py-20 bg-transparent transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Header & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl font-sans">
                Core Curricula Paths
              </h2>
              <p className="mt-3 text-lg text-slate-500 dark:text-slate-400 max-w-2xl">
                Explore deep, semester-grade curriculum paths. Review modules, details, and enroll.
              </p>
            </div>
          </div>

          {/* Cards Grid: 4 per row on desktop (lg:grid-cols-4) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {isLoading
              ? Array.from({ length: 4 }).map((_, idx) => (
                  <CourseCardSkeleton key={idx} />
                ))
              : featuredCourses.map((course) => (
                  <CourseCard key={course._id} course={course} />
                ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/courses">
              <Button
                className="bg-brand text-white font-semibold cursor-pointer"
              >
                Browse All Courses
              </Button>
            </Link>
          </div>

        </div>
      </section>

      {/* 5. Interactive Pathfinder Section (Signature Element) */}
      <Pathfinder />

      {/* 6. Step-by-Step Learning Loop (How it works) */}
      <section className="w-full py-20 bg-transparent border-t border-b border-slate-200/65 dark:border-slate-800/40 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl font-sans">
              The Gradian Progression Loop
            </h2>
            <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              How we train professionals in complex structures and composition principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center gap-4 group">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-slate-200 dark:border-slate-800 dark:bg-zinc-900 text-brand font-bold text-lg shadow-sm group-hover:border-brand transition-colors">
                01
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Acquire Blueprint</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                Select your path and download structured project guidelines, evaluation limits, and runtime test scripts.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center gap-4 group">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-slate-200 dark:border-slate-800 dark:bg-zinc-900 text-brand font-bold text-lg shadow-sm group-hover:border-brand transition-colors">
                02
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Develop & Run</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                Compose code, photograph galleries, or formulate growth specs. Verify against requirements locally before submission.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center gap-4 group">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-slate-200 dark:border-slate-800 dark:bg-zinc-900 text-brand font-bold text-lg shadow-sm group-hover:border-brand transition-colors">
                03
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Human Evaluation</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                An expert evaluates your submission manually, pointing out structural errors and suggesting alternative designs.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col items-center text-center gap-4 group">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white border border-slate-200 dark:border-slate-800 dark:bg-zinc-900 text-brand font-bold text-lg shadow-sm group-hover:border-brand transition-colors">
                04
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Master Modules</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
                Incorporate expert feedback, pass evaluation, and unlock succeeding nodes, slowly building up your cryptographic portfolio.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 7. Alumni Testimonials Grid */}
      <section className="w-full py-20 bg-transparent transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl font-sans">
              Feedback from Gradian Alumni
            </h2>
            <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              See what students say about manual evaluation boards and structured learning tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Testimonial 1 */}
            <div className="border border-slate-100 dark:border-zinc-800 p-6 rounded-2xl bg-white dark:bg-zinc-900/20 flex flex-col justify-between shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)]">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                &quot;The evaluations on the Product Strategy path were incredibly rigorous. My evaluator spent a page explaining pricing tier structures and customer acquisition cost adjustments. I learned more in 2 months than in prior coursework.&quot;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-200/60 dark:border-slate-800/60 pt-4">
                <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 text-xs">
                  SK
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Sarah K.</div>
                  <div className="text-[10px] font-mono text-slate-400">Growth Product Manager, Stripe</div>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="border border-slate-100 dark:border-zinc-800 p-6 rounded-2xl bg-white dark:bg-zinc-900/20 flex flex-col justify-between shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)]">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                &quot;I was skeptical about manual evaluation at this scale, but it is excellent. The feedback is highly technical, pointing out composition issues and suggesting better patterns. It is constructive and actionable.&quot;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-200/60 dark:border-slate-800/60 pt-4">
                <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 text-xs">
                  ML
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Marcus L.</div>
                  <div className="text-[10px] font-mono text-slate-400">Interface Engineer, Netflix</div>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="border border-slate-100 dark:border-zinc-800 p-6 rounded-2xl bg-white dark:bg-zinc-900/20 flex flex-col justify-between shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)]">
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                &quot;The photography path pushed my camera mechanics to their limits. Getting graded on natural light mapping and exposure ratios helped me establish my commercial photography studio.&quot;
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-200/60 dark:border-slate-800/60 pt-4">
                <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center font-bold text-slate-600 dark:text-slate-400 text-xs">
                  AR
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Alex R.</div>
                  <div className="text-[10px] font-mono text-slate-400">Founder, Lightbox Labs</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. Interactive FAQ Accordion */}
      <FAQ />

      {/* 9. Sleek CTA Banner (Newsletter / Enrollment) */}
      <section className="w-full py-16 bg-transparent border-t border-slate-200 dark:border-slate-850 transition-colors">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-brand p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col items-center text-center gap-6">
            
            {/* Background design accents */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:20px_30px]" />
            <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-white/5 blur-xl" />
            <div className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-white/5 blur-xl" />

            <div className="relative z-10 space-y-3">
              <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl font-sans">
                Build Practical Competencies Today
              </h2>
              <p className="text-sm md:text-base text-brand-light max-w-xl mx-auto leading-relaxed">
                Join 4,000+ professionals learning and developing real projects. Enter your email to receive course brochures and update notices.
              </p>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="relative z-10 flex flex-col sm:flex-row gap-2.5 w-full max-w-md"
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-1 rounded-lg border-0 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white placeholder-white/50 focus:bg-white/20 focus:ring-2 focus:ring-white focus:outline-none transition-all placeholder:font-sans font-mono"
              />
              <button
                type="submit"
                className="rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-brand hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Get Started
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

    </div>
  );
}
