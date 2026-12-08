"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/social-icon";
import { Tilt } from "@/components/animations/tilt";
import { projects } from "@/data/projects";
import { ui } from "@/data/ui";
import type { Project, ProjectCategory } from "@/types/content";
import { useLocale } from "@/components/providers/locale-provider";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;
const ALL_CATEGORIES: ProjectCategory[] = ["fullstack", "frontend", "devops", "ai"];
// Only offer filters that match at least one project, so empty categories
// never produce a blank grid. New categories appear automatically.
const FILTERS: Filter[] = [
  "all",
  ...ALL_CATEGORIES.filter((c) => projects.some((p) => p.category === c)),
];

export function Projects() {
  const { t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="scroll-mt-24 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow={t(ui.projects.eyebrow)} title={t(ui.projects.title)} />

        {/* Category filters */}
        <div
          role="group"
          aria-label={t(ui.projects.eyebrow)}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={cn(
                "relative cursor-pointer rounded-full border px-5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200",
                // The active state is drawn by the pill below, so its border
                // only has to hold the width — transparent, not absent, or the
                // row shifts 2px every time the filter changes.
                filter === f
                  ? "border-transparent text-accent-fg"
                  : "border-line-strong text-muted hover:bg-foreground hover:text-background",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{t(ui.projects.filters[f])}</span>
            </button>
          ))}
        </div>

        {/* Project grid */}
        <motion.ul layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <Tilt className="h-full">
                  <ProjectCard project={project} onSelect={() => setSelected(project)} />
                </Tilt>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function ProjectCard({ project, onSelect }: { project: Project; onSelect: () => void }) {
  const { t } = useLocale();

  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-line-strong">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized={project.image.endsWith(".svg")}
        />
        <span className="absolute top-3 left-3">
          <Badge accent>{t(ui.projects.filters[project.category])}</Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl leading-tight tracking-tight uppercase">
          {project.title}
        </h3>
        <p className="mt-1 text-xs font-semibold tracking-wide text-accent">{t(project.role)}</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t(project.description)}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((item) => (
            <li key={item}>
              <Badge>{item}</Badge>
            </li>
          ))}
          {project.tech.length > 4 && <Badge>+{project.tech.length - 4}</Badge>}
        </ul>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <div className="flex items-center gap-3 text-muted">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${t(ui.projects.code)}`}
                className="transition-colors hover:text-accent"
              >
                <GitHubIcon className="h-4.5 w-4.5" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} — ${t(ui.projects.liveDemo)}`}
                className="transition-colors hover:text-accent"
              >
                <ExternalLink className="h-4.5 w-4.5" aria-hidden />
              </a>
            )}
            {!project.github && !project.demo && (
              <span className="text-xs italic">{t(ui.projects.linksSoon)}</span>
            )}
          </div>
          <button
            type="button"
            onClick={onSelect}
            className="link-underline cursor-pointer text-sm font-medium text-accent"
          >
            {t(ui.projects.viewDetails)}
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t } = useLocale();
  const closeRef = useRef<HTMLButtonElement>(null);

  // Escape to close, focus management, and scroll lock while open.
  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#17161a]/80 sm:items-center sm:p-6"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-background-2 sm:rounded-3xl"
          >
            <div className="relative aspect-[16/9]">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 672px) 100vw, 672px"
                className="object-cover"
                unoptimized={project.image.endsWith(".svg")}
              />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t(ui.projects.close)}
                className="glass-strong absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:text-accent"
              >
                <X className="h-4.5 w-4.5" aria-hidden />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl leading-tight tracking-tight uppercase"
                >
                  {project.title}
                </h3>
                <Badge accent>{t(ui.projects.filters[project.category])}</Badge>
              </div>

              <p className="mt-1 text-sm text-muted">{t(ui.projects.teamNote)}</p>

              <p className="mt-4 leading-relaxed text-muted">{t(project.details)}</p>

              <p className="mt-6 text-xs font-semibold tracking-widest text-muted uppercase">
                {t(ui.projects.myRole)}
              </p>
              <p className="mt-1 text-sm text-foreground">{t(project.role)}</p>

              <p className="mt-6 text-xs font-semibold tracking-widest text-muted uppercase">
                {t(ui.projects.techUsed)}
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase transition-colors hover:bg-foreground hover:text-background"
                  >
                    <GitHubIcon className="h-4 w-4" /> {t(ui.projects.code)}
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-brand bg-brand px-5 py-2.5 text-xs font-semibold tracking-[0.1em] text-accent-fg uppercase transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden /> {t(ui.projects.liveDemo)}
                  </a>
                )}
                {!project.github && !project.demo && (
                  <p className="text-sm text-muted italic">{t(ui.projects.linksSoon)}</p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
