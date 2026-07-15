"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Input } from "@/components/ui";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("general");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !message) {
      setError("Please fill in all form inputs.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-12 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl font-sans">
            Contact Gradian
          </h1>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Have questions about course paths, pricing, or grading panels? Get in touch with our curriculum team.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Channels (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-2xl">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-brand" />
                Support Coordinates
              </h2>
              
              <ul className="space-y-6 text-sm text-slate-500 dark:text-slate-400">
                <li className="flex items-start gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200">Office HQ</h4>
                    <p className="mt-1 leading-relaxed">
                      100 Pine Street, Suite 1200<br />San Francisco, CA 94111
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200">Email Enquiries</h4>
                    <p className="mt-1 leading-relaxed">
                      <a href="mailto:curriculum@gradian.edu" className="hover:text-brand transition-colors">
                        curriculum@gradian.edu
                      </a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200">Direct Telephone</h4>
                    <p className="mt-1 leading-relaxed">
                      <a href="tel:+14155550190" className="hover:text-brand transition-colors">
                        +1 (415) 555-0190
                      </a>
                    </p>
                  </div>
                </li>
              </ul>

            </div>
          </div>

          {/* Right Column: Contact Form (7 Columns) */}
          <div className="lg:col-span-7">
            {success && (
              <div className="mb-6 flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-250 p-5 text-sm text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400 animate-fadeIn">
                <CheckCircle2 className="h-5.5 w-5.5 text-success shrink-0" />
                <div>
                  <h4 className="font-bold">Message Sent!</h4>
                  <p className="text-xs mt-0.5">We have received your enquiry. A curriculum coordinator will reply within 24 hours.</p>
                </div>
              </div>
            )}

            <div className="p-8 border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-[0_10px_40px_rgba(0,0,0,0.06)] rounded-2xl">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
                Send a Message
              </h2>

              {error && (
                <div className="mb-6 p-3 bg-danger/10 border border-danger/25 text-danger text-xs font-semibold rounded-lg">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name */}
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

                {/* Email */}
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

                {/* Category Select */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                    Category Inquiry
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-zinc-950 text-sm font-medium text-slate-700 dark:text-slate-350 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand cursor-pointer"
                  >
                    <option value="general">General Enrollment Info</option>
                    <option value="billing">Pricing &amp; Corporate Billing</option>
                    <option value="grading">Review Board / Grading Panels</option>
                    <option value="other">Other Inquiries</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                    Message Body
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Write details of your question here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 rounded-lg border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-zinc-950 text-sm font-medium text-slate-700 dark:text-slate-350 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  isPending={isLoading}
                  className="w-full font-bold h-11 mt-2 cursor-pointer"
                >
                  Send Message
                  {!isLoading && <Send className="h-4 w-4 ml-1.5" />}
                </Button>

              </form>

            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
