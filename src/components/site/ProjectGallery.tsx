import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Play, ArrowUpRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";
import { VideoPlayer } from "./VideoPlayer";
import { cn } from "@/lib/utils";

interface ProjectGalleryProps {
  limit?: number;
  featuredOnly?: boolean;
  showFilter?: boolean;
  className?: string;
}

export function ProjectGallery({
  limit,
  featuredOnly = false,
  showFilter = true,
  className = "",
}: ProjectGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeVideo, setActiveVideo] = useState<{ src: string; title: string } | null>(null);

  // Extract unique categories
  const categories = [
    "All",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  let displayProjects = projects;
  if (featuredOnly) {
    displayProjects = displayProjects.filter((p) => p.featured);
  }
  if (selectedCategory !== "All") {
    displayProjects = displayProjects.filter((p) => p.category === selectedCategory);
  }
  if (limit) {
    displayProjects = displayProjects.slice(0, limit);
  }

  return (
    <div className={cn("space-y-8", className)}>
      {/* Category Filter */}
      {showFilter && (
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent font-semibold block">
              Filter by Category
            </span>
            <span className="text-silver/40 font-mono text-[9px]">·</span>
            <span className="font-script text-accent text-lg normal-case">selected work</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-1.5 font-mono text-[9px] uppercase tracking-wider transition-all cursor-pointer",
                  selectedCategory === cat
                    ? "bg-accent text-black font-bold shadow-[0_0_15px_rgba(212,176,98,0.25)]"
                    : "bg-white/[0.03] text-silver/70 border border-white/10 hover:border-white/30 hover:text-white",
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cinematic Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {displayProjects.map((project, idx) => {
          const isFullCaseStudy = project.slug === "parkour-day-staefa";
          const hasVideo = Boolean(project.video);

          return (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.35 }}
              onClick={() => {
                if (hasVideo) {
                  setActiveVideo({ src: project.video!, title: project.title });
                }
              }}
              className="group relative aspect-[16/10] sm:aspect-video w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-[#08080a] shadow-xl transition-all duration-500 hover:border-accent/40 hover:shadow-[0_12px_45px_rgba(212,176,98,0.15)] cursor-pointer"
            >
              {/* Media Thumbnail */}
              <img
                src={project.cover}
                alt={project.title}
                loading="lazy"
                className="size-full object-cover opacity-85 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
              />

              {/* Clean Cinematic Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 group-hover:from-black/95 group-hover:via-black/40 transition-colors duration-500" />

              {/* Center Play Icon (Revealed on Hover) */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {hasVideo ? (
                  <div className="flex size-14 items-center justify-center rounded-full bg-accent text-black shadow-2xl transition-all duration-300 transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-hover:shadow-[0_0_25px_rgba(212,176,98,0.4)]">
                    <Play className="size-5 fill-current ml-0.5" />
                  </div>
                ) : (
                  <div className="flex size-14 items-center justify-center rounded-full bg-accent text-black shadow-2xl transition-all duration-300 transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100">
                    <ArrowUpRight className="size-6" />
                  </div>
                )}
              </div>

              {/* Bottom Clean Typography Block */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 z-10 space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent font-semibold">
                    {project.category}
                  </span>
                  <span className="text-silver/40 font-mono text-[9px]">·</span>
                  <span className="font-mono text-[9px] text-silver/60 tracking-wider">
                    {project.location} · {project.year}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight uppercase group-hover:text-accent transition-colors duration-200">
                    {project.title}
                  </h3>
                </div>

                {/* Subtitle / credits note if present */}
                {project.credits ? (
                  <p className="font-mono text-[8px] text-silver/50 tracking-wider pt-0.5">
                    Main Recording & Editing: VISURE GMBH · Co-Filming: Finn Ryf
                  </p>
                ) : (
                  <p className="font-mono text-[8px] text-silver/50 tracking-wider pt-0.5">
                    {project.exactRole}
                  </p>
                )}

                {/* Action Row on Hover */}
                <div className="pt-3 flex items-center gap-4 text-[9px] font-mono uppercase tracking-widest text-silver/60 group-hover:text-silver/90 transition-colors">
                  {hasVideo && (
                    <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
                      <Play className="size-3 fill-current" />
                      <span>Watch Film</span>
                    </span>
                  )}

                  {isFullCaseStudy && (
                    <Link
                      to="/work/$slug"
                      params={{ slug: project.slug }}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-silver/70 hover:text-white transition-colors cursor-pointer border-b border-white/20 pb-0.5 ml-auto"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="size-3" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Video Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-xl"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-5xl aspect-video border border-white/10 bg-black rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-4 left-4 z-30 flex items-center gap-2 font-mono text-[9px] uppercase tracking-widest text-white/90 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
                <span className="text-accent">ORYN ZERO</span>
                <span>·</span>
                <span>{activeVideo.title}</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-30 flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 hover:text-accent transition-colors cursor-pointer"
              >
                Close <X className="size-3.5" />
              </button>
              <VideoPlayer src={activeVideo.src} autoPlay={true} loop={true} muted={false} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
