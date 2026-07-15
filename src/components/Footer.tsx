import Link from "next/link";
import { GraduationCap, Github, Twitter, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-zinc-950/40 transition-colors">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Identity */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-white">
                <GraduationCap className="h-4.5 w-4.5" />
              </div>
              <span className="font-sans font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                Gradian<span className="text-brand">.</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs">
              Rigorous, project-first curricula designed for software engineers. Complete challenges, receive human feedback, and build architectural depth.
            </p>
            <div className="flex items-center gap-4 text-slate-400 dark:text-slate-500">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">
                <Github className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Core Paths */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase mb-4">Curricula</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#curricula" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  Frontend Architecture
                </a>
              </li>
              <li>
                <a href="#curricula" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  Distributed Systems
                </a>
              </li>
              <li>
                <a href="#curricula" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  Database Internals
                </a>
              </li>
              <li>
                <a href="#curricula" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  Compiler Engineering
                </a>
              </li>
            </ul>
          </div>

          {/* Resources & Info */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  About Gradian
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  Contact Support
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase mb-4">Office</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-brand shrink-0 mt-0.5" />
                <span>100 Pine Street, Suite 1200<br />San Francisco, CA 94111</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 text-brand shrink-0" />
                <a href="mailto:curriculum@gradian.edu" className="hover:text-brand transition-colors">curriculum@gradian.edu</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 text-brand shrink-0" />
                <a href="tel:+14155550190" className="hover:text-brand transition-colors">+1 (415) 555-0190</a>
              </li>
            </ul>
          </div>

        </div>

        <hr className="my-8 border-slate-200 dark:border-slate-800" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <div>
            &copy; {currentYear} Gradian. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-brand transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-brand transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
