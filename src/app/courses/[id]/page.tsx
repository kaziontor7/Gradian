"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Star, Clock, User, Award, CheckCircle2, Bookmark } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CourseDetailsPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const courseId = resolvedParams.id;
  const { courses, fetchEnrollments, user } = useAuth();
  const toast = useToast();

  const router = useRouter();

  // Find active course details
  const course = useMemo(() => {
    return courses.find((c) => c._id === courseId);
  }, [courses, courseId]);

  // Find 3 related courses (same category, excluding current course)
  const relatedCourses = useMemo(() => {
    if (!course) return [];
    let list = courses.filter((c) => c.category === course.category && c._id !== course._id);
    if (list.length === 0) {
      // Fallback to any other courses
      list = courses.filter((c) => c._id !== course._id);
    }
    return list.slice(0, 3);
  }, [courses, course]);

  const [isEnrolling, setIsEnrolling] = useState(false);

  const handleEnroll = async () => {
    if (!course) return;
    
    if (user?.role === "instructor") {
      toast.error("Instructors cannot enroll in courses. Please log in with a student account.");
      return;
    }

    setIsEnrolling(true);
    try {
      const res = await fetch("/api/enrollments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course._id }),
      });
      if (res.ok) {
        await fetchEnrollments();
        toast.success("Enrolled successfully!");
        router.push("/items/manage");
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to enroll");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected error occurred.");
    } finally {
      setIsEnrolling(false);
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center py-20 px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Course Not Found</h2>
          <p className="text-sm text-slate-500 mt-2">The course you are looking for does not exist or has been deleted.</p>
          <Link href="/courses">
            <Button variant="primary" className="mt-5 font-semibold cursor-pointer">
              Back to Explore
            </Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Mock Reviews (Unchanged)
  const reviews = [
    {
      name: "Marcus V.",
      role: "Verified Student",
      rating: 5,
      date: "3 weeks ago",
      comment: "Incredible depth. The manual code evaluations pointed out modular layout issues I didn't even notice. Pacing is perfect for professionals.",
    },
    {
      name: "Sophia L.",
      role: "Verified Student",
      rating: 4.5,
      date: "1 month ago",
      comment: "Highly demanding projects but the feedback loops are absolutely top-tier. I loved the sandbox execution labs.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors mb-6 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Explore
        </Link>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Info (Left 8 Columns) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Main Header / Banner */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-brand/10 text-brand dark:bg-brand/20">
                  {course.category}
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                  Published by {course.instructor}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                {course.title}
              </h1>
              <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                {course.shortDesc}
              </p>
            </div>

            {/* Banner Image */}
            <div className="h-96 w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-zinc-800">
              <img
                src={course.imageUrl}
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Description & Overview */}
            <div className="p-6 border border-slate-100 dark:border-slate-850 bg-white dark:bg-zinc-900/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] rounded-xl">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Course Overview
              </h2>
              <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed space-y-4">
                <p>{course.fullDesc}</p>
                <p>
                  Our curricula are structured for active production building rather than passive ingestion. 
                  Every course assignment contains concrete benchmarks that must be satisfied. 
                  You will commit projects directly to our repository branches and submit review requests to receive personalized evaluations.
                </p>
              </div>
            </div>

            {/* Prerequisites */}
            <div className="p-6 border border-slate-100 dark:border-slate-850 bg-white dark:bg-zinc-900/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] rounded-xl">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Prerequisites & Requirements
              </h2>
              <ul className="space-y-3">
                {course.prerequisites?.map((prereq, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-brand shrink-0 mt-0.5" />
                    <span>{prereq}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reviews Section */}
            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Student Feedback
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((rev, index) => (
                  <div key={index} className="p-5 border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/20 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.02)] rounded-xl flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${
                                i < Math.floor(rev.rating)
                                  ? "fill-warning text-warning"
                                  : "text-slate-350 dark:text-slate-600"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] font-mono text-slate-450 dark:text-slate-500">{rev.date}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                        &quot;{rev.comment}&quot;
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                      <div className="h-7 w-7 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center font-bold text-slate-500 dark:text-slate-400 text-xs">
                        {rev.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-slate-900 dark:text-white">{rev.name}</div>
                        <div className="text-[9px] text-slate-400">{rev.role}</div>
                      </div>
                    </div>
                 </div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar Panel (Right 4 Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6 sticky top-24">
            
            {/* Quick specifications Card */}
            <div className="p-6 border border-slate-100 dark:border-slate-850 bg-white dark:bg-zinc-900/40 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-2xl">
              
              <div className="text-center pb-4 mb-4 border-b border-slate-100 dark:border-slate-800/80">
                <span className="text-xs font-mono text-slate-400 uppercase">Tuition Fee</span>
                <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white mt-1">
                  {course.price}
                </div>
              </div>

              <div className="space-y-4 my-6">
                
                {/* Duration */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Clock className="h-4.5 w-4.5 text-brand" />
                    Duration
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">{course.duration}</span>
                </div>

                {/* Level */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Award className="h-4.5 w-4.5 text-brand" />
                    Level
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">{course.difficulty}</span>
                </div>

                {/* Format */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <Bookmark className="h-4.5 w-4.5 text-brand" />
                    Format
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">{course.location}</span>
                </div>

                {/* Instructor */}
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                    <User className="h-4.5 w-4.5 text-brand" />
                    Instructor
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">{course.instructor}</span>
                </div>

              </div>

              <Button
                variant="primary"
                isPending={isEnrolling}
                className="w-full font-bold h-11 shadow-sm cursor-pointer"
                onPress={handleEnroll}
              >
                Enroll in Course
              </Button>

            </div>

          </div>

        </div>

        {/* Related Items Section */}
        <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
            Related Curricula Paths
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedCourses.map((rc) => (
              <CourseCard key={rc._id} course={rc} />
            ))}
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
