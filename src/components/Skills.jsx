import { useState } from "react";
import { ChevronRight, Code2, Store, TrendingUp } from "lucide-react";
import { skillCategories } from "../data/skills";
import SectionHeader from "./SectionHeader";

const categoryIcons = {
  TrendingUp,
  Store,
  Code2,
};

function SkillCard({ category, className = "" }) {
  const Icon = categoryIcons[category.icon] || Code2;

  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 bg-[#F4F7FB] dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors flex flex-col ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 shrink-0 rounded-lg bg-[#2563EB]/10 dark:bg-[#070D19] border border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE]">
          <Icon className="w-4 h-4" aria-hidden="true" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
          {category.title}
        </h3>
      </div>

      <p className="mt-2.5 text-xs sm:text-sm text-[#0B1324]/75 dark:text-white/80 leading-snug">
        {category.summary}
      </p>

      <div className="mt-3.5 pt-3.5 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-1.5">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] sm:text-xs font-medium bg-white dark:bg-[#070D19] text-[#0B1324] dark:text-white/90 border border-black/10 dark:border-white/15 hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % skillCategories.length);
  };

  const activeCategory = skillCategories[activeIndex];

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#0B1324] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="My Skills & Expertise"
          subtitle="A focused combination of marketing strategy, e-commerce operations, and modern web engineering."
        />

        {/* Mobile Only: Single Skill Card + Right-Side ">" Switcher */}
        <div className="md:hidden">
          <div className="flex items-stretch gap-2.5">
            <SkillCard category={activeCategory} className="flex-1 min-w-0" />

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next skill category (${activeIndex + 1} of ${skillCategories.length})`}
              className="shrink-0 w-11 rounded-2xl bg-[#F4F7FB] dark:bg-[#0F1B33] border border-[#2563EB]/30 dark:border-[#22D3EE]/35 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] active:scale-95 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                {activeIndex + 1}/{skillCategories.length}
              </span>
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {skillCategories.map((category, idx) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${category.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-5 bg-[#2563EB] dark:bg-[#22D3EE]"
                    : "w-1.5 bg-black/20 dark:bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: All Three Categories Visible */}
        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-3 gap-5">
          {skillCategories.map((category) => (
            <SkillCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
}
