import { useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
  X,
} from "lucide-react";
import { projectsData } from "../data/projects";
import { getWhatsAppUrl } from "../data/siteConfig";
import SectionHeader from "./SectionHeader";

function ProjectPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover object-top"
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col justify-between p-3.5 bg-gradient-to-br from-[#0F1B33] via-[#0B1324] to-[#050A14] text-white">
      {/* Browser Top Bar */}
      <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/10">
        <div className="flex items-center gap-1" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-[#22D3EE]/80" />
          <span className="w-2 h-2 rounded-full bg-[#FBBF24]/85" />
        </div>
        <span className="text-[10px] font-mono text-white/75 truncate px-2 py-0.5 rounded bg-white/5 border border-white/10">
          {project.domainDisplay}
        </span>
        <ExternalLink
          className="w-3 h-3 text-[#22D3EE] shrink-0"
          aria-hidden="true"
        />
      </div>

      {/* Center Architectural Preview Placeholder */}
      <div className="my-auto py-1 text-center">
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#070D19] text-[#22D3EE] border border-[#22D3EE]/35 mb-1">
          <Layers className="w-3 h-3 text-[#FBBF24]" aria-hidden="true" />
          {project.previewLabel}
        </span>
        <p className="font-display font-bold text-lg sm:text-xl tracking-tight text-[#60A5FA]">
          {project.name}
        </p>
      </div>

      {/* Bottom Live URL Footer */}
      <div className="pt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-white/70">
        <span>Live Storefront Available</span>
        <span className="text-[#60A5FA] font-semibold">Open Live Site →</span>
      </div>
    </div>
  );
}

function ProjectCard({ project, onViewProject, className = "" }) {
  return (
    <article
      className={`group rounded-2xl overflow-hidden bg-[#F4F7FB] dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:shadow-[0_14px_34px_rgba(37,99,235,0.18)] transition-all duration-200 flex flex-col ${className}`}
    >
      {/* Compact Project Visual Frame */}
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name} live website`}
        className="block relative h-28 sm:h-32 lg:h-36 w-full overflow-hidden border-b border-black/10 dark:border-white/10 bg-[#050A14]"
      >
        <ProjectPreview project={project} />
      </a>

      {/* Card Body */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          <span className="inline-block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#0891B2] dark:text-[#22D3EE]">
            {project.category}
          </span>

          <h3 className="mt-0.5 text-base sm:text-xl font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
            {project.name}
          </h3>

          <p className="mt-1 text-xs sm:text-sm text-[#0B1324]/75 dark:text-white/85 leading-snug">
            {project.description}
          </p>

          <ul className="mt-2 pt-2 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-1">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="inline-flex items-center px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-medium bg-white dark:bg-[#070D19] text-[#0B1324]/85 dark:text-white/85 border border-black/5 dark:border-white/10"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-2.5 pt-2.5 border-t border-black/10 dark:border-white/10 flex flex-wrap items-center gap-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors border border-[#22D3EE]/25"
          >
            {project.primaryCta}
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          {project.secondaryCta === "View Project" ? (
            <button
              type="button"
              onClick={() => onViewProject(project)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#2563EB]/40 dark:border-[#60A5FA]/45 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors cursor-pointer"
            >
              {project.secondaryCta}
            </button>
          ) : (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#2563EB]/40 dark:border-[#60A5FA]/45 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors"
            >
              {project.secondaryCta}
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projectsData.length);
  };

  const activeProject = projectsData[activeIndex];

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#0B1324] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio"
          title="My Recent Projects"
          subtitle="Real Projects. Practical Experience. Digital Solutions."
        />

        {/* Mobile Only: Single Project Card + Right-Side ">" Switcher */}
        <div className="md:hidden">
          <div className="flex items-stretch gap-2.5">
            <ProjectCard
              project={activeProject}
              onViewProject={setSelectedProject}
              className="flex-1 min-w-0"
            />

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next project (${activeIndex + 1} of ${projectsData.length})`}
              className="shrink-0 w-11 rounded-2xl bg-[#F4F7FB] dark:bg-[#0F1B33] border border-[#2563EB]/30 dark:border-[#22D3EE]/35 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] active:scale-95 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                {activeIndex + 1}/{projectsData.length}
              </span>
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {projectsData.map((project, idx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${project.name}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-5 bg-[#2563EB] dark:bg-[#22D3EE]"
                    : "w-1.5 bg-black/20 dark:bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: Both Project Cards Visible */}
        <div className="hidden md:grid md:grid-cols-2 gap-6">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onViewProject={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050A14]/80 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl bg-white dark:bg-[#0F1B33] border border-black/10 dark:border-white/15 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0891B2] dark:text-[#22D3EE]">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 text-2xl font-bold text-[#1D4ED8] dark:text-[#60A5FA]"
                >
                  {selectedProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="p-2 rounded-xl border border-black/10 dark:border-white/15 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#0B1324]/80 dark:text-white/85 leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="mt-5 p-4 rounded-2xl bg-[#F4F7FB] dark:bg-[#070D19] border border-black/10 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0B1324]/60 dark:text-white/60 mb-3">
                Key Deliverables &amp; Focus Areas
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#0B1324]/85 dark:text-white/85"
                  >
                    <CheckCircle2
                      className="w-4 h-4 mt-0.5 shrink-0 text-[#0891B2] dark:text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors"
              >
                Visit Live Store
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hello Ahmad! I saw your ${selectedProject.name} project and would like to discuss building something similar for my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[#2563EB]/40 dark:border-[#60A5FA]/45 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors"
              >
                Request Similar Project
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
