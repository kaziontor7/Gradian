"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { GraduationCap, ArrowLeft, Send, Sparkles, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button, Input } from "@/components/ui";
import { Select } from "@/components/Select";

export default function AddCoursePage() {
  const { isLoggedIn, fetchCourses, user } = useAuth();
  const toast = useToast();
  const router = useRouter();

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [isLoggedIn, router]);

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Technology");
  const [shortDesc, setShortDesc] = useState("");
  const [fullDesc, setFullDesc] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");
  const [difficulty, setDifficulty] = useState<"Foundations" | "Intermediate" | "Advanced">("Intermediate");
  const [imageUrl, setImageUrl] = useState("");
  const [prereqInput, setPrereqInput] = useState("");
  const [prerequisites, setPrerequisites] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-zinc-950">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand" />
      </div>
    );
  }

  const handleAddPrereq = () => {
    if (prereqInput.trim() !== "") {
      setPrerequisites([...prerequisites, prereqInput.trim()]);
      setPrereqInput("");
    }
  };

  const handleRemovePrereq = (index: number) => {
    setPrerequisites(prerequisites.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title || !shortDesc || !fullDesc || !price || !duration) {
      setError("Please fill in all required fields marked with an asterisk (*).");
      return;
    }

    setIsLoading(true);

    setIsLoading(true);

    try {
      const defaultImg =
        category === "Writing"
          ? "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop"
          : category === "Design"
          ? "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=800&auto=format&fit=crop"
          : category === "Business"
          ? "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop"
          : "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop";

      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          shortDesc,
          fullDesc,
          price: price.startsWith("$") ? price : `$${price}`,
          duration,
          location: "Online (Self-Paced)",
          difficulty,
          imageUrl: imageUrl.trim() || defaultImg,
          prerequisites: prerequisites.length > 0 ? prerequisites : ["No prior experience required."],
          instructor: user?.name || "Instructor",
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to add course");
      }

      await fetchCourses();
      toast.success("Course published successfully!");
      setSuccess(true);
      setTimeout(() => {
        router.push("/courses");
      }, 1500);
    } catch (err) {
      console.error(err);
      toast.error("Failed to publish course listing.");
      setError("Failed to create course. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow mx-auto max-w-3xl w-full px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white transition-colors mb-6 group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Explore
        </Link>

        {/* Success Banner */}
        {success && (
          <div className="mb-8 flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-250 p-6 text-sm text-emerald-800 dark:bg-emerald-950/20 dark:border-emerald-900/50 dark:text-emerald-400 animate-fadeIn">
            <CheckCircle2 className="h-6 w-6 text-success shrink-0" />
            <div>
              <h4 className="font-bold text-base">Course Published Successfully!</h4>
              <p className="text-xs mt-1">Redirecting you to the explore page to view your new listing...</p>
            </div>
          </div>
        )}

        {/* Form Card wrapper */}
        <div className="p-8 border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-[0_10px_40px_rgba(0,0,0,0.06)] rounded-2xl">
          
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-5 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand/20">
              <Sparkles className="h-5.5 w-5.5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Publish a New Course
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-450 mt-0.5">
                Add an interdisciplinary learning path to the Gradian catalog.
              </p>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-3.5 bg-danger/10 border border-danger/25 text-danger text-xs font-semibold rounded-lg">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Row 1: Title */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                Course Title *
              </label>
              <Input
                type="text"
                placeholder="e.g. Mastering Advanced Lighting in Photography"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Row 2: Category, Difficulty, Price, Duration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                  Category *
                </label>
                <Select
                  value={category}
                  onChange={setCategory}
                  options={[
                    { label: "Technology", value: "Technology" },
                    { label: "Writing", value: "Writing" },
                    { label: "Design", value: "Design" },
                    { label: "Business", value: "Business" },
                    { label: "Languages", value: "Languages" },
                  ]}
                  placeholder="Select Category"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                  Difficulty Level *
                </label>
                <Select
                  value={difficulty}
                  onChange={(val) => setDifficulty(val as "Foundations" | "Intermediate" | "Advanced")}
                  options={[
                    { label: "Foundations", value: "Foundations" },
                    { label: "Intermediate", value: "Intermediate" },
                    { label: "Advanced", value: "Advanced" },
                  ]}
                  placeholder="Select Difficulty"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                  Tuition Fee (USD) *
                </label>
                <Input
                  type="text"
                  placeholder="e.g. 149"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                  Duration *
                </label>
                <Input
                  type="text"
                  placeholder="e.g. 8 hours"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full"
                />
              </div>
            </div>

            {/* Row 3: Short Description */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                Short Summary *
              </label>
              <Input
                type="text"
                placeholder="A concise, 1-sentence teaser of what students will accomplish..."
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Row 4: Full Description */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                Detailed Course Overview *
              </label>
              <textarea
                rows={4}
                placeholder="Provide a comprehensive breakdown of topics, assignments, grading methodologies, and final portfolio deliverables..."
                value={fullDesc}
                onChange={(e) => setFullDesc(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-200/80 bg-white dark:border-slate-800 dark:bg-zinc-950 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>

            {/* Row 5: Banner Image URL */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                Optional Banner Image URL
              </label>
              <Input
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Row 6: Prerequisites Dynamic Builder */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1.5 font-mono">
                Syllabus Prerequisites
              </label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="e.g. Familiarity with photographic aperture settings"
                  value={prereqInput}
                  onChange={(e) => setPrereqInput(e.target.value)}
                  className="flex-1"
                />
                <Button
                  type="button"
                  onPress={handleAddPrereq}
                  className="font-semibold px-4 cursor-pointer"
                >
                  Add
                </Button>
              </div>

              {/* Prerequisites list */}
              {prerequisites.length > 0 && (
                <ul className="mt-3 space-y-2 border border-slate-100 dark:border-slate-800 p-3 rounded-lg bg-slate-50/50 dark:bg-zinc-900/50">
                  {prerequisites.map((prereq, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between text-xs text-slate-655 dark:text-slate-350"
                    >
                      <span className="truncate max-w-[90%]">{prereq}</span>
                      <button
                        type="button"
                        onClick={() => handleRemovePrereq(index)}
                        className="text-danger hover:underline font-bold font-mono cursor-pointer"
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              isPending={isLoading}
              className="w-full font-bold h-11 cursor-pointer"
            >
              Publish Course Listing
              {!isLoading && <Send className="h-4 w-4 ml-1.5" />}
            </Button>

          </form>

        </div>

      </main>

      <Footer />
    </div>
  );
}
