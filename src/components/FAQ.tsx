"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqData: FAQItem[] = [
    {
      question: "What makes Gradian different from standard online learning platforms?",
      answer: "Unlike standard video-based platforms that focus on passive viewing, Gradian is project-driven and feedback-first. You write actual code against real architectural constraints, submit your work, and receive manual, line-by-line feedback from senior engineers. We don't verify by automated multiple-choice tests; we verify by structural code quality."
    },
    {
      question: "Are there real instructors grading my submissions?",
      answer: "Yes. Every single core curriculum challenge you submit is graded manually by an experienced engineer. They provide inline code reviews, suggest alternative design patterns, review runtime complexity, and ensure your code complies with enterprise production standards."
    },
    {
      question: "Can I study at my own pace?",
      answer: "Absolutely. Gradian curricula are fully self-paced. Once enrolled, you gain lifetime access to the curriculum modules, workspace terminals, and discussion forums. You can progress as fast or slow as your schedule allows, and request reviews whenever your project is ready."
    },
    {
      question: "What pre-requisites are expected?",
      answer: "Our curriculum paths are divided by experience tiers. While our Foundations paths assume basic familiarity with programming syntax, our Advanced tracks (like Distributed Systems or Compiler Internals) require strong proficiency in at least one systems language (Go, Rust, C++) or TypeScript and a solid grasp of data structures."
    },
    {
      question: "Is there a certification or proof of completion?",
      answer: "Upon completing all milestone projects in a curriculum path and passing the final review panel, you receive a cryptographically signed Gradian certificate. In addition, you receive a public profile link demonstrating your graded projects, review logs, and skill path metrics."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full py-20 bg-slate-50 dark:bg-zinc-950/20 transition-colors">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl font-sans">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400">
            Everything you need to know about Gradian&apos;s methodology, reviews, and progression.
          </p>
        </div>

        {/* Accordion Group */}
        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-zinc-900/60 transition-all duration-200"
              >
                <button
                  onClick={() => handleToggle(index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-zinc-900/90 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-base sm:text-lg flex items-start gap-3">
                    <HelpCircle className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 dark:text-slate-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-brand" : ""
                    }`}
                  />
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[500px] border-t border-slate-100 dark:border-slate-800/80" : "max-h-0"
                  }`}
                >
                  <div className="px-6 py-5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50/30 dark:bg-zinc-900/30">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
