"use client";

import { useState, useEffect } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { CheckCircle2, Lock, Play, Hourglass, Award, GitMerge, FileCode, Users } from "lucide-react";


interface PathNode {
  id: string;
  title: string;
  status: "completed" | "active" | "locked";
  duration: string;
  concepts: string[];
  skills: { name: string; value: number }[];
  submissions: { name: string; hours: number }[];
}

const pathNodesData: PathNode[] = [
  {
    id: "node-1",
    title: "Foundations of Human-Centered Design",
    status: "completed",
    duration: "6 hours",
    concepts: ["Design Thinking", "User Research & Surveys", "Visual Typography", "Wireframing & Layouts"],
    skills: [
      { name: "Design Depth", value: 95 },
      { name: "Technical Scope", value: 40 },
      { name: "Strategy", value: 50 },
      { name: "Storytelling", value: 65 },
      { name: "Pacing", value: 30 },
    ],
    submissions: [
      { name: "Mon", hours: 1.5 },
      { name: "Tue", hours: 2 },
      { name: "Wed", hours: 1.2 },
      { name: "Thu", hours: 0.8 },
      { name: "Fri", hours: 0.5 },
      { name: "Sat", hours: 0 },
      { name: "Sun", hours: 0 },
    ],
  },
  {
    id: "node-2",
    title: "Advanced TypeScript & Web Engineering",
    status: "active",
    duration: "10 hours",
    concepts: ["Conditional Types", "Compiler AST Hooking", "Asynchronous Concurrency", "Performance Profiling"],
    skills: [
      { name: "Design Depth", value: 70 },
      { name: "Technical Scope", value: 95 },
      { name: "Strategy", value: 60 },
      { name: "Storytelling", value: 40 },
      { name: "Pacing", value: 50 },
    ],
    submissions: [
      { name: "Mon", hours: 2.2 },
      { name: "Tue", hours: 1.8 },
      { name: "Wed", hours: 3 },
      { name: "Thu", hours: 2.5 },
      { name: "Fri", hours: 1.5 },
      { name: "Sat", hours: 4 },
      { name: "Sun", hours: 2.8 },
    ],
  },
  {
    id: "node-3",
    title: "Strategic Pricing & Product Growth",
    status: "locked",
    duration: "12 hours",
    concepts: ["Cohort Retention Curves", "CAC/LTV Analysis", "Monetization Models", "Funnel Experiments"],
    skills: [
      { name: "Design Depth", value: 60 },
      { name: "Technical Scope", value: 75 },
      { name: "Strategy", value: 95 },
      { name: "Storytelling", value: 55 },
      { name: "Pacing", value: 70 },
    ],
    submissions: [
      { name: "Mon", hours: 0 },
      { name: "Tue", hours: 0 },
      { name: "Wed", hours: 0 },
      { name: "Thu", hours: 0 },
      { name: "Fri", hours: 0 },
      { name: "Sat", hours: 0 },
      { name: "Sun", hours: 0 },
    ],
  },
  {
    id: "node-4",
    title: "Storytelling & Creative Narrative",
    status: "locked",
    duration: "15 hours",
    concepts: ["Narrative Arc Construction", "Character Dossiers", "Dialogue Pacing", "Voice Development"],
    skills: [
      { name: "Design Depth", value: 80 },
      { name: "Technical Scope", value: 30 },
      { name: "Strategy", value: 70 },
      { name: "Storytelling", value: 95 },
      { name: "Pacing", value: 90 },
    ],
    submissions: [
      { name: "Mon", hours: 0 },
      { name: "Tue", hours: 0 },
      { name: "Wed", hours: 0 },
      { name: "Thu", hours: 0 },
      { name: "Fri", hours: 0 },
      { name: "Sat", hours: 0 },
      { name: "Sun", hours: 0 },
    ],
  },
];

export default function Pathfinder() {
  const [selectedNode, setSelectedNode] = useState<PathNode>(pathNodesData[1]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true);
  }, []);

  const handleNodeClick = (nodeId: string) => {
    const node = pathNodesData.find((n) => n.id === nodeId);
    if (node) {
      setSelectedNode(node);
    }
  };

  return (
    <section id="pathfinder" className="w-full py-20 bg-transparent transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-xs font-mono font-semibold text-brand dark:bg-brand/20">
            <GitMerge className="h-3.5 w-3.5" />
            Signature Pathfinder
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Interactive Learning Pathfinder
          </h2>
          <p className="mt-4 text-lg text-slate-500 dark:text-slate-400 max-w-3xl">
            Click on curriculum nodes below to navigate. Real-time stats panels reveal how each discipline shapes your multidisciplinary competency profile.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Node Tree Navigator (Left 5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 bg-slate-50/50 dark:bg-zinc-900/20 backdrop-blur-sm">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 font-sans">
              Interdisciplinary Roadmap
            </h3>

            {/* SVG Visual Node Paths */}
            <div className="relative flex flex-col gap-8 py-4 pl-4 select-none">
              
              {/* Connecting line */}
              <div className="absolute left-[33px] top-6 bottom-6 w-0.5 bg-slate-200 dark:bg-slate-800" />

              {pathNodesData.map((node, index) => {
                const isSelected = selectedNode.id === node.id;
                
                return (
                  <div
                    key={node.id}
                    onClick={() => handleNodeClick(node.id)}
                    className={`relative z-10 flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? "bg-white dark:bg-zinc-900 shadow-md border border-slate-200/80 dark:border-slate-800 scale-[1.02]"
                        : "hover:bg-slate-100/80 dark:hover:bg-zinc-900/40 border border-transparent"
                    }`}
                  >
                    {/* Node status indicators */}
                    <div className="mt-0.5">
                      {node.status === "completed" && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50">
                          <CheckCircle2 className="h-5 w-5" />
                        </div>
                      )}
                      {node.status === "active" && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 dark:bg-brand/20 text-brand border border-brand/30 animate-pulse">
                          <Play className="h-4 w-4 fill-brand" />
                        </div>
                      )}
                      {node.status === "locked" && (
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700/50">
                          <Lock className="h-4.5 w-4.5" />
                        </div>
                      )}
                    </div>

                    {/* Node Details */}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wide px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-slate-400">
                          Step 0{index + 1}
                        </span>
                        <span className="text-xs font-mono text-slate-400 dark:text-slate-500 flex items-center gap-1">
                          <Hourglass className="h-3 w-3" />
                          {node.duration}
                        </span>
                      </div>
                      <h4 className={`text-base font-bold mt-1.5 ${
                        isSelected ? "text-brand" : "text-slate-800 dark:text-slate-200"
                      }`}>
                        {node.title}
                      </h4>
                    </div>

                  </div>
                );
              })}
            </div>
            
            <div className="mt-6 text-xs font-mono text-slate-400 dark:text-slate-500 border-t border-slate-200 dark:border-slate-800 pt-4 flex justify-between items-center">
              <span>Path: Gradian Core Professional Track</span>
              <span className="flex items-center gap-1 text-brand">
                <Award className="h-3.5 w-3.5" /> Core Tier
              </span>
            </div>
          </div>

          {/* Stats Analytics Dashboard (Right 7 Columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 bg-slate-50/50 dark:bg-zinc-900/20 backdrop-blur-sm shadow-none">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {selectedNode.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  Node Context Panel &amp; Skill Impact Matrix
                </p>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center">
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                  selectedNode.status === "completed"
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/50"
                    : selectedNode.status === "active"
                    ? "bg-brand/10 text-brand border-brand/20 dark:bg-brand/20 dark:border-brand/40"
                    : "bg-slate-100 text-slate-500 border-slate-200 dark:bg-zinc-800 dark:text-slate-400 dark:border-slate-700"
                }`}>
                  {selectedNode.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Sub-grid for Dashboard Content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              
              {/* Left Column: Covered Concepts */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <FileCode className="h-4 w-4" /> Syllabus Coverage
                </h4>
                <ul className="space-y-2">
                  {selectedNode.concepts.map((concept, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand shrink-0 mt-2" />
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Skill Impact Chart */}
              <div className="flex flex-col gap-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Award className="h-4 w-4" /> Skill Signature
                </h4>
                <div className="h-48 w-full border border-slate-200/50 dark:border-slate-800/40 rounded-xl bg-white dark:bg-zinc-900/80 p-2">
                  {isMounted ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={selectedNode.skills}>
                        <PolarGrid stroke="#e2e8f0" strokeDasharray="3 3" className="dark:stroke-slate-800" />
                        <PolarAngleAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 9 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 8 }} />
                        <Radar
                          name="Target Profile"
                          dataKey="value"
                          stroke="hsl(224, 76%, 48%)"
                          fill="hsl(224, 76%, 48%)"
                          fillOpacity={0.2}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-400 font-mono">
                      Rendering chart data...
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Weekly Velocity Block */}
            <div className="mt-6 border-t border-slate-200 dark:border-slate-800/80 pt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-3">
                <Users className="h-4 w-4" /> Submissions Activity (Hours/Day)
              </h4>
              <div className="h-28 w-full border border-slate-200/50 dark:border-slate-800/40 rounded-xl bg-white dark:bg-zinc-900/80 p-2">
                {isMounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={selectedNode.submissions}>
                      <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 9 }} stroke="transparent" />
                      <YAxis tick={{ fill: "#94a3b8", fontSize: 9 }} stroke="transparent" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#0f172a",
                          borderColor: "#334155",
                          borderRadius: "8px",
                          color: "#fff",
                          fontSize: "11px",
                        }}
                      />
                      <Bar dataKey="hours" fill="hsl(162, 70%, 35%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-slate-400 font-mono">
                    Rendering chart data...
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
