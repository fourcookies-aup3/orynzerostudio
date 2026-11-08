import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Play } from "lucide-react";
import { PageHero } from "@/components/site/SectionHeader";
import { showreel } from "@/data/site";
import { useState } from "react";
import { VideoPlayer } from "@/components/site/VideoPlayer";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { ProjectGallery } from "@/components/site/ProjectGallery";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work & Productions — ORYN ZERO Studio" },
      {
        name: "description",
        content:
          "Selected cinematic productions, FPV aerial sequences, and event films by ORYN ZERO Studio in Switzerland.",
      },
      { property: "og:title", content: "Work & Productions — ORYN ZERO Studio" },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow={
          <div className="flex items-center gap-2">
            <span>Portfolio & Productions</span>
            <span className="text-silver/40">·</span>
            <span className="font-script text-accent text-xl normal-case">selected work</span>
          </div>
        }
        title={
          <>
            Work Defined by{" "}
            <span className="font-script text-accent font-normal text-5xl sm:text-7xl md:text-8xl normal-case pl-1.5 inline-block relative top-1">
              movement.
            </span>
          </>
        }
        intro="Real productions demonstrating dynamic FPV perspectives, synchronized ground cinematography, and movement-first editing."
      />

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-20">
          {/* 1. Studio Reel (Distinguished from Client Work) */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent font-semibold">
                  Studio Showreel
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  FPV Perspectives & Movement Reel
                </h2>
              </div>
              <span className="font-mono text-[10px] text-silver/40 uppercase tracking-widest">
                Studio Production · 2026
              </span>
            </div>

            <div
              onClick={() => setActiveVideo(showreel.src)}
              className="group relative aspect-video overflow-hidden rounded-3xl border border-white/10 bg-black cursor-pointer shadow-2xl transition-all duration-500 hover:border-accent/40"
            >
              <img
                src={showreel.poster}
                alt="ORYN ZERO FPV Showreel"
                loading="eager"
                className="size-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex size-16 items-center justify-center rounded-full bg-accent text-black shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play className="size-6 fill-current ml-1" />
                </div>
              </div>

              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-accent block mb-1">
                    ORYN ZERO · Studio Reel
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    High-Velocity Aerials & Precision Proximity
                  </h3>
                  <p className="mt-1 text-xs text-silver/70 max-w-lg font-light leading-relaxed">
                    A compilation of dynamic chase lines, continuous indoor single-takes, and cinematic Swiss aerial perspectives.
                  </p>
                </div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/80 bg-black/60 px-3 py-1.5 rounded-full border border-white/10 shrink-0">
                  Watch Showreel
                </span>
              </div>
            </div>
          </div>

          {/* 2. Client Case Studies & Production Gallery */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent font-semibold">
                  Productions & Case Studies
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
                  Cinematic Case Studies & Work
                </h2>
              </div>
              <span className="font-mono text-[10px] text-silver/40 uppercase tracking-widest">
                Switzerland · Boutique Production
              </span>
            </div>

            {/* Responsive Project Gallery with Category Filter and Cinematic Hover Effects */}
            <ProjectGallery showFilter={true} />
          </div>

          {/* Direct CTA */}
          <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.02] to-transparent p-10 sm:p-14 text-center space-y-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accent">
              Let's Film Movement
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Have a production in mind?
            </h3>
            <p className="text-xs sm:text-sm text-silver/70 max-w-lg mx-auto font-light leading-relaxed">
              Whether you need close-proximity FPV flight lines for an upcoming event or complete film production, tell us what you're planning.
            </p>
            <div className="pt-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 font-mono text-[9px] font-bold uppercase tracking-[0.25em] text-black hover:bg-white transition-all shadow-[0_0_20px_rgba(212,176,98,0.2)]"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Video Modal */}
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
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-30 flex items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-widest text-white bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 hover:text-accent transition-colors cursor-pointer"
              >
                Close <X className="size-3.5" />
              </button>
              <VideoPlayer src={activeVideo} autoPlay={true} loop={true} muted={false} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
