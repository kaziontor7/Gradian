"use client";

import Link from "next/link";
import { Star, Clock, User, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui";
import { Course } from "@/context/AuthContext";

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="group flex flex-col justify-between h-[450px] w-full rounded-2xl border border-slate-100 bg-white dark:border-zinc-800/80 dark:bg-zinc-900/40 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:border-brand/40 overflow-hidden">
      {/* Upper Content wrapper */}
      <div className="relative">
        
        {/* Course Banner Image */}
        <div className="h-44 w-full relative overflow-hidden bg-slate-100 dark:bg-zinc-800">
          <img
            src={course.imageUrl}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          {/* Category Tag Overlay */}
          <div className="absolute top-3 left-3">
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-slate-900/80 text-white dark:bg-zinc-950/80 backdrop-blur-sm">
              {course.category}
            </span>
          </div>
        </div>

        {/* Padding Content */}
        <div className="p-5 flex flex-col gap-2">
          
          {/* Metadata Row */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 dark:text-slate-500">
            <span className="font-bold uppercase tracking-wider text-brand">{course.difficulty}</span>
            <span className="flex items-center gap-0.5 font-semibold">
              <Star className="h-3 w-3 fill-warning text-warning" />
              {(course.rating ?? 5.0).toFixed(2)}
            </span>
          </div>

          {/* Course Title */}
          <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1 group-hover:text-brand transition-colors line-clamp-1">
            {course.title}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
            {course.shortDesc}
          </p>
        </div>
      </div>

      {/* Footer / Pricing details (always pushed to bottom) */}
      <div className="px-5 pb-5 pt-4 border-t border-slate-100 dark:border-slate-800/40 flex flex-col gap-3 mt-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <User className="h-3.5 w-3.5" />
            <span className="truncate max-w-[80px]">{course.instructor.split(" ")[0]}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-1">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 uppercase">Tuition</span>
            <span className="text-base font-bold font-mono text-slate-800 dark:text-white">{course.price}</span>
          </div>
          
          <Link href={`/courses/${course._id}`}>
            <Button
              size="sm"
              variant="outline"
              className="text-xs border-brand/20 text-brand hover:bg-brand hover:text-white dark:border-brand/35 dark:text-brand-light dark:hover:bg-brand cursor-pointer h-8.5 rounded-lg px-3.5"
            >
              View Details
              <ChevronRight className="h-3.5 w-3.5 ml-0.5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CourseCardSkeleton() {
  return (
    <div className="flex flex-col justify-between h-[450px] w-full rounded-2xl border border-slate-200 dark:border-slate-850 bg-white dark:bg-zinc-900/40 p-5 animate-pulse overflow-hidden">
      <div className="space-y-4">
        {/* Banner Skeleton */}
        <div className="h-36 w-full rounded-xl bg-slate-200 dark:bg-zinc-800" />
        
        {/* Category & Rating Skeleton */}
        <div className="flex justify-between items-center">
          <div className="h-3 w-1/4 rounded bg-slate-200 dark:bg-zinc-800" />
          <div className="h-3 w-1/6 rounded bg-slate-200 dark:bg-zinc-800" />
        </div>
        
        {/* Title Skeleton */}
        <div className="space-y-2">
          <div className="h-5 w-3/4 rounded bg-slate-200 dark:bg-zinc-800" />
          <div className="h-5 w-1/2 rounded bg-slate-200 dark:bg-zinc-800" />
        </div>

        {/* Short Description Skeleton */}
        <div className="space-y-1.5 pt-1">
          <div className="h-3.5 w-full rounded bg-slate-100 dark:bg-zinc-800/60" />
          <div className="h-3.5 w-5/6 rounded bg-slate-100 dark:bg-zinc-800/60" />
        </div>
      </div>

      {/* Footer Skeleton */}
      <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-3">
        <div className="flex justify-between">
          <div className="h-3 w-1/4 rounded bg-slate-200 dark:bg-zinc-800" />
          <div className="h-3 w-1/4 rounded bg-slate-200 dark:bg-zinc-800" />
        </div>
        <div className="flex items-center justify-between">
          <div className="h-7 w-12 rounded bg-slate-200 dark:bg-zinc-800" />
          <div className="h-8 w-24 rounded bg-slate-200 dark:bg-zinc-800" />
        </div>
      </div>
    </div>
  );
}
