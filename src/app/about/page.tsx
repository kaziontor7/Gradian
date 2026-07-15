"use client";

import Link from "next/link";
import { GraduationCap, ArrowRight, ShieldCheck, HeartHandshake, Eye } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow mx-auto max-w-4xl w-full px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
              <GraduationCap className="h-7 w-7" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl font-sans">
            About Gradian
          </h1>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Establishing a new standard of academic depth in digital education through project-first, human-evaluated curricula.
          </p>
        </div>

        {/* Narrative Section */}
        <div className="space-y-8 mb-16">
          <div className="p-8 border border-slate-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] rounded-2xl">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
              Our Methodology
            </h2>
            <p className="text-sm sm:text-base text-slate-655 dark:text-slate-350 leading-relaxed mb-4">
              Online learning has clustered around passive video consumption and automated multiple-choice tests. 
              While this allows for massive scale, it strips away the core of true skill development: **rigorous feedback**.
            </p>
            <p className="text-sm sm:text-base text-slate-655 dark:text-slate-350 leading-relaxed">
              Gradian was founded to reverse this. We structure our learning paths around hard projects with specific constraints. 
              Every project you submit is reviewed manually, line-by-line, by experienced engineers and creators. 
              We don&apos;t just check if your code runs or if your composition fits the format; we evaluate *how* you structured it, 
              addressing performance optimization, design geometry, and structural scalability.
            </p>
          </div>
        </div>

        {/* Pillars / Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className="p-6 border border-slate-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] rounded-xl flex flex-col gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <ShieldCheck className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Absolute Integrity</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              We never utilize AI models to review or grade your submissions. Every review is manually drafted by human industry experts.
            </p>
          </div>

          <div className="p-6 border border-slate-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] rounded-xl flex flex-col gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10 text-success">
              <HeartHandshake className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Active Mentorship</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Our review boards act as mentors. We suggest alternative layouts, architectural design improvements, and performance audits.
            </p>
          </div>

          <div className="p-6 border border-slate-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] rounded-xl flex flex-col gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10 text-warning">
              <Eye className="h-5.5 w-5.5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Public Portfolios</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Gradian certificates are cryptographically verified and link directly to your submissions ledger for prospective employers.
            </p>
          </div>

        </div>

        {/* CTA Banner */}
        <div className="text-center border-t border-slate-200 dark:border-slate-800 pt-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Ready to challenge yourself?
          </h2>
          <Link href="/courses">
            <Button
              variant="primary"
              className="font-bold cursor-pointer"
            >
              Explore Curricula Catalog
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
