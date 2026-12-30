"use client"

import { SectionWrapper } from "@/components/section-wrapper"
import { PORTFOLIO_DATA } from "@/lib/data"
import { ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa"
import { motion } from "framer-motion"

export function Projects() {
  return (
    <SectionWrapper id="projects" className="bg-primary/5">
      <div className="flex flex-col gap-12">
        <div className="space-y-4 z-10">
          <h2 className="text-4xl md:text-5xl font-black uppercase inline-block bg-primary text-primary-foreground px-4 py-2 brutal-border rotate-1 font-[family-name:var(--font-space-grotesk)] tracking-tight">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-[60ch] leading-relaxed mt-4">
            A selection of my recent work, highlighting full-stack development, UI/UX design, and complex problem-solving.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:gap-7">
          {PORTFOLIO_DATA.projects.map((project, index) => {
            const isBlackLeft = index % 2 === 0

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
                viewport={{ once: true, margin: "-60px" }}
                className={`group relative grid grid-cols-1 ${
                  isBlackLeft ? "md:grid-cols-[25%_75%]" : "md:grid-cols-[75%_25%]"
                } md:min-h-[260px] lg:min-h-[280px] bg-white text-black border-2 border-black brutal-shadow-sm hover:brutal-shadow hover:-translate-y-1 hover:-translate-x-1 transition-all duration-200 overflow-hidden`}
              >
                {/* Diagonal Black Panel Background (Desktop) */}
                <div
                  aria-hidden="true"
                  className={`hidden md:block pointer-events-none absolute inset-y-0 w-[28.5%] bg-black ${
                    isBlackLeft
                      ? "left-0 [clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]"
                      : "right-0 [clip-path:polygon(0_0,100%_0,100%_100%,12%_100%)]"
                  }`}
                />

                {/* Black Panel — 25%: Image + Open & GitHub Buttons */}
                <div
                  className={`relative z-10 order-1 ${
                    isBlackLeft ? "md:order-1" : "md:order-2"
                  } bg-black md:bg-transparent text-white px-5 pt-5 pb-10 md:px-4 md:pt-4 md:pb-12 lg:px-5 lg:pt-5 lg:pb-14 flex flex-col gap-4`}
                >
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="block relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-white border border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="w-full h-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 800 500" preserveAspectRatio="none"><rect width="100%" height="100%" fill="%23f4f4f5"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="28" fill="%2371717a">Preview</text></svg>'
                      }}
                    />
                  </a>

                  <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 h-9 px-2 bg-white text-black text-[11px] lg:text-xs font-bold uppercase tracking-wide border border-white rounded-sm hover:bg-neutral-200 active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      <span>Open</span>
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 h-9 px-2 bg-transparent text-white text-[11px] lg:text-xs font-bold uppercase tracking-wide border border-white/70 rounded-sm hover:bg-white hover:text-black active:translate-y-px transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      <FaGithub className="h-3.5 w-3.5 shrink-0" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                {/* White Panel — 75%: Title, Description, Tech Stack */}
                <div
                  className={`relative z-10 order-2 ${
                    isBlackLeft
                      ? "md:order-2 md:pr-8 md:pl-[8%] lg:pr-10"
                      : "md:order-1 md:pl-8 md:pr-[8%] lg:pl-10"
                  } px-6 pt-6 pb-10 md:pt-6 md:pb-12 lg:pt-7 lg:pb-14 flex flex-col gap-4`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold tracking-widest text-neutral-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="h-px w-8 bg-neutral-300" aria-hidden="true" />
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-500">
                        Project
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl lg:text-3xl font-black tracking-tight leading-[1.15] text-black">
                      {project.title}
                    </h3>

                    <p className="text-neutral-600 text-sm md:text-[15px] leading-relaxed max-w-[65ch]">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-400 shrink-0">
                      Tech Stack
                    </span>
                    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                      {project.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="font-mono text-[11px] md:text-xs font-semibold text-black bg-neutral-100 border border-black/80 px-2.5 py-0.5 rounded-sm"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
