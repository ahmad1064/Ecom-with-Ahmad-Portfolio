import { useState } from "react";
import { ChevronRight } from "lucide-react";
import SectionHeader from "./SectionHeader";

const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "Understand your business, goals, target audience, and requirements.",
  },
  {
    step: "02",
    title: "Strategize",
    description: "Create a customized development or marketing strategy.",
  },
  {
    step: "03",
    title: "Execute",
    description:
      "Build your website or store, develop content, and implement marketing campaigns.",
  },
  {
    step: "04",
    title: "Optimize & Grow",
    description:
      "Monitor performance, improve strategies, and work toward sustainable business growth.",
  },
];

function ProcessCard({ item, className = "" }) {
  return (
    <div
      className={`group rounded-2xl sm:rounded-3xl p-4 sm:p-6 bg-white dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:shadow-[0_12px_30px_rgba(37,99,235,0.16)] transition-all duration-200 flex flex-col ${className}`}
    >
      <div className="flex items-center justify-between mb-3.5 sm:mb-5">
        <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg text-sm font-display font-bold bg-[#F59E0B]/10 text-[#D97706] dark:bg-[#070D19] dark:text-[#FBBF24] border border-[#D97706]/30 dark:border-[#FBBF24]/35">
          {item.step}
        </span>
        <span
          className="h-px flex-1 ml-3 bg-black/10 dark:bg-white/10 group-hover:bg-[#0891B2]/60 dark:group-hover:bg-[#22D3EE]/60 transition-colors"
          aria-hidden="true"
        />
      </div>

      <h3 className="text-lg sm:text-xl font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
        {item.title}
      </h3>

      <p className="mt-2 text-xs sm:text-base text-[#0B1324]/75 dark:text-white/80 leading-relaxed">
        {item.description}
      </p>
    </div>
  );
}

export default function WorkProcess() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % processSteps.length);
  };

  const activeStep = processSteps[activeIndex];

  return (
    <section
      id="process"
      className="py-12 sm:py-16 lg:py-20 bg-[#F4F7FB] dark:bg-[#070D19] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Workflow"
          title="How I Work"
          subtitle="A clear, structured process designed to take your digital project from idea to launch and sustainable growth."
        />

        {/* Mobile Only: Single Step Card + Right-Side ">" Switcher */}
        <div className="md:hidden">
          <div className="flex items-stretch gap-2.5">
            <ProcessCard item={activeStep} className="flex-1 min-w-0" />

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next workflow step (${activeIndex + 1} of ${processSteps.length})`}
              className="shrink-0 w-11 rounded-2xl bg-white dark:bg-[#0F1B33] border border-[#2563EB]/30 dark:border-[#22D3EE]/35 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] active:scale-95 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                {activeIndex + 1}/{processSteps.length}
              </span>
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {processSteps.map((step, idx) => (
              <button
                key={step.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${step.step} ${step.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-5 bg-[#2563EB] dark:bg-[#22D3EE]"
                    : "w-1.5 bg-black/20 dark:bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: All Four Steps Visible */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processSteps.map((item) => (
            <ProcessCard key={item.step} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
