"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Trash2, Eye, Edit2, Plus, FolderKanban } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui";
import { AlertDialog } from "@/components/AlertDialog";

export default function InstructorManageCoursesPage() {
  const { isLoggedIn, courses, fetchCourses, user, isLoading } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Redirect if not logged in or wrong role
  useEffect(() => {
    if (isLoading) return;
    if (!isLoggedIn) {
      router.push("/login");
    } else if (user?.role === "student") {
      router.push("/items/manage/student");
    }
  }, [isLoggedIn, user, isLoading, router]);

  if (isLoading || !isLoggedIn || user?.role !== "instructor") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand" />
      </div>
    );
  }

  // Filter courses created by this instructor
  const instructorCourses = courses.filter((course) => course.instructorId === user.id);

  const confirmDelete = (courseId: string) => {
    setDeleteTargetId(courseId);
    setIsAlertOpen(true);
  };

  const executeDelete = async () => {
    if (!deleteTargetId) return;
    setIsDeletingId(deleteTargetId);
    setIsAlertOpen(false);
    try {
      const res = await fetch(`/api/courses/${deleteTargetId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchCourses();
        toast.success("Course listing deleted successfully!");
      } else {
        toast.error("Failed to delete course listing.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected error occurred.");
    } finally {
      setIsDeletingId(null);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Back Link & Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors mb-3 group"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Explore
            </Link>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
              Instructor Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
              Publish, modify, or archive your active course listings.
            </p>
          </div>

          <Link href="/items/add">
            <Button
              variant="primary"
              className="font-bold flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
            >
              <Plus className="h-4.5 w-4.5" />
              Add New Course
            </Button>
          </Link>
        </div>

        {/* Table / Grid Container */}
        {instructorCourses.length > 0 ? (
          <div className="border border-slate-100 dark:border-slate-800/85 bg-white dark:bg-zinc-900/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-xl overflow-hidden">
            
            {/* Desktop Table View */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left text-sm text-slate-500 dark:text-slate-400">
                <thead className="bg-slate-50 dark:bg-zinc-950 font-mono text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-200/80 dark:border-slate-800/80">
                  <tr>
                    <th scope="col" className="px-6 py-4">Course Info</th>
                    <th scope="col" className="px-6 py-4">Category</th>
                    <th scope="col" className="px-6 py-4">Difficulty</th>
                    <th scope="col" className="px-6 py-4">Price</th>
                    <th scope="col" className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                  {instructorCourses.map((course) => {
                    const isDeleting = isDeletingId === course._id;

                    return (
                      <tr
                        key={course._id}
                        className={`hover:bg-slate-50/50 dark:hover:bg-zinc-900/40 transition-colors ${
                          isDeleting ? "opacity-30 scale-95 transition-all duration-300" : ""
                        }`}
                      >
                        {/* Course Title and Info */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-16 rounded overflow-hidden border border-slate-200/50 dark:border-slate-800 bg-slate-100 shrink-0">
                              <img
                                src={course.imageUrl}
                                alt={course.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="max-w-[200px] truncate">
                              <div className="font-bold text-slate-900 dark:text-white truncate">{course.title}</div>
                              <div className="text-[11px] text-slate-400 font-mono truncate">{course.duration}</div>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">
                          {course.category}
                        </td>

                        {/* Difficulty */}
                        <td className="px-6 py-4">
                          <span className={`text-[10px] font-mono font-bold tracking-wide px-2 py-0.5 rounded ${
                            course.difficulty === "Advanced"
                              ? "bg-brand/10 text-brand"
                              : course.difficulty === "Intermediate"
                              ? "bg-warning/10 text-warning"
                              : "bg-success/10 text-success"
                          }`}>
                            {course.difficulty}
                          </span>
                        </td>

                        {/* Price */}
                        <td className="px-6 py-4 font-bold font-mono text-slate-900 dark:text-white">
                          {course.price}
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/courses/${course._id}`} title="View Public Details">
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-8 px-2.5 min-w-0 cursor-pointer border-transparent"
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </Link>
                            <Link href={`/items/edit/${course._id}`} title="Edit Course Listing">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8 px-2.5 min-w-0 cursor-pointer border-slate-200"
                              >
                                <Edit2 className="h-4 w-4" />
                              </Button>
                            </Link>
                             <span title="Delete Course Listing">
                              <Button
                                size="sm"
                                variant="danger"
                                onPress={() => confirmDelete(course._id)}
                                className="h-8 px-2.5 min-w-0 cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </span>
                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center bg-white dark:bg-zinc-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
            <FolderKanban className="h-12 w-12 text-slate-350 mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">No courses listed yet</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
              Add your first course curriculum to start managing your workspace listing.
            </p>
            <Link href="/items/add">
              <Button
                variant="primary"
                size="sm"
                className="mt-6 font-bold cursor-pointer"
              >
                Add Your First Course
              </Button>
            </Link>
          </div>
        )}

      </main>

      <Footer />

      <AlertDialog
        isOpen={isAlertOpen}
        onClose={() => {
          setIsAlertOpen(false);
          setDeleteTargetId(null);
        }}
        onConfirm={executeDelete}
        title="Delete Course Listing"
        message="Are you sure you want to delete this course? All student enrollments for this course will be deleted as well. This action cannot be undone."
        confirmLabel="Delete"
        isPending={isDeletingId !== null}
      />
    </div>
  );
}
