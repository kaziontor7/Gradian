"use client";

import { useState, useEffect, useMemo } from "react";
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CourseCard, CourseCardSkeleton } from "@/components/CourseCard";
import { Input, Button } from "@/components/ui";
import { Select } from "@/components/Select";

export default function ExplorePage() {
  const { courses } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [sortBy, setSortBy] = useState("rating-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  // Extract unique categories dynamically
  const categories = useMemo(() => {
    const cats = courses.map((c) => c.category);
    return ["all", ...Array.from(new Set(cats))];
  }, [courses]);

  // Simulate loader on filter/search change to show our skeleton design
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoading(true);
    const timer = setTimeout(() => {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory, selectedDifficulty, sortBy, currentPage]);

  // Reset page on filter changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedDifficulty, sortBy]);

  // Filter and Sort Logic
  const filteredAndSortedCourses = useMemo(() => {
    let result = [...courses];

    // Search query check
    if (searchTerm.trim() !== "") {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(term) ||
          c.shortDesc.toLowerCase().includes(term) ||
          c.instructor.toLowerCase().includes(term)
      );
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((c) => c.category === selectedCategory);
    }

    // Difficulty filter
    if (selectedDifficulty !== "all") {
      result = result.filter((c) => c.difficulty === selectedDifficulty);
    }

    // Sorting
    result.sort((a, b) => {
      const priceA = parseFloat(a.price.replace("$", ""));
      const priceB = parseFloat(b.price.replace("$", ""));

      switch (sortBy) {
        case "price-asc":
          return priceA - priceB;
        case "price-desc":
          return priceB - priceA;
        case "rating-desc":
        default:
          return b.rating - a.rating;
      }
    });

    return result;
  }, [courses, searchTerm, selectedCategory, selectedDifficulty, sortBy]);

  // Pagination Constants (8 courses per page)
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredAndSortedCourses.length / itemsPerPage) || 1;
  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedCourses.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedCourses, currentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-zinc-950 transition-colors duration-300">
      <Navbar />

      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Page title */}
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            Explore Curricula
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Browse through our multi-disciplinary learning paths. Learn with sandboxes and get expert reviews.
          </p>
        </div>

        {/* Search, Filter, Sort Controls Panel */}
        <div className="mb-8 p-5 border border-slate-100 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)] rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input (Takes 5 columns) */}
            <div className="md:col-span-5 relative flex items-center">
              <Search className="absolute left-3 h-4.5 w-4.5 text-slate-400 pointer-events-none z-10" />
              <Input
                placeholder="Search by course title, keyword, or instructor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9"
              />
            </div>

             {/* Category Select (Takes 3 columns) */}
            <div className="md:col-span-3">
              <Select
                value={selectedCategory}
                onChange={setSelectedCategory}
                options={[
                  { label: "All Categories", value: "all" },
                  ...categories.filter((cat) => cat !== "all").map((cat) => ({
                    label: cat,
                    value: cat,
                  })),
                ]}
                placeholder="Category"
                icon={<SlidersHorizontal className="h-4 w-4" />}
              />
            </div>

            {/* Difficulty Select (Takes 2 columns) */}
            <div className="md:col-span-2">
              <Select
                value={selectedDifficulty}
                onChange={setSelectedDifficulty}
                options={[
                  { label: "All Difficulties", value: "all" },
                  { label: "Foundations", value: "Foundations" },
                  { label: "Intermediate", value: "Intermediate" },
                  { label: "Advanced", value: "Advanced" },
                ]}
                placeholder="Difficulty"
                icon={<SlidersHorizontal className="h-4 w-4" />}
              />
            </div>

            {/* Sort Select (Takes 2 columns) */}
            <div className="md:col-span-2">
              <Select
                value={sortBy}
                onChange={setSortBy}
                options={[
                  { label: "Highest Rated", value: "rating-desc" },
                  { label: "Price: Low to High", value: "price-asc" },
                  { label: "Price: High to Low", value: "price-desc" },
                ]}
                placeholder="Sort By"
                icon={<ArrowUpDown className="h-4 w-4" />}
              />
            </div>

          </div>
        </div>

        {/* Results grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <CourseCardSkeleton key={idx} />
            ))}
          </div>
        ) : paginatedCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedCourses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white dark:bg-zinc-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
            <RefreshCw className="h-10 w-10 text-slate-300 dark:text-slate-650 animate-spin-slow mb-4" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">No courses match your filters</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xs">
              Try adjusting your query keywords or clearing filter categories.
            </p>
            <Button
              variant="primary"
              size="sm"
              className="mt-5 font-semibold cursor-pointer"
              onPress={() => {
                setSearchTerm("");
                setSelectedCategory("all");
                setSelectedDifficulty("all");
                setSortBy("rating-desc");
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}

        {/* Pagination Section */}
        {filteredAndSortedCourses.length > itemsPerPage && !isLoading && (
          <div className="mt-12 flex items-center justify-center gap-4">
            <Button
              size="sm"
              variant="outline"
              isDisabled={currentPage === 1}
              onPress={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className={`font-semibold cursor-pointer ${currentPage === 1 ? "opacity-50 pointer-events-none" : ""}`}
            >
              Previous
            </Button>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Page <span className="font-bold text-slate-800 dark:text-slate-200">{currentPage}</span> of {totalPages}
            </div>
            <Button
              size="sm"
              variant="outline"
              isDisabled={currentPage === totalPages}
              onPress={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              className={`font-semibold cursor-pointer ${currentPage === totalPages ? "opacity-50 pointer-events-none" : ""}`}
            >
              Next
            </Button>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
