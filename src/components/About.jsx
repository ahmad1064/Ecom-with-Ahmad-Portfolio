import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Code2,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { getWhatsAppUrl } from "../data/siteConfig";
import SectionHeader from "./SectionHeader";

const aboutHighlights = [
  {
    title: "Digital Marketing & Social Media Growth",
    description:
      "Strategic content planning, audience engagement, and targeted paid advertising built for measurable brand visibility.",
    icon: TrendingUp,
  },
  {
    title: "E-commerce & Shopify Solutions",
    description:
      "Conversion-focused Shopify store setup, theme customization, product management, and online store optimization.",
    icon: ShoppingBag,
  },
  {
    title: "Website Development & Online Presence",
    description:
      "Clean, responsive websites built with modern frontend standards to establish brand credibility and convert visitors.",
    icon: Code2,
  },
];

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % aboutHighlights.length);
  };

  const activeItem = aboutHighlights[activeIndex];
  const ActiveIcon = activeItem.icon;

  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#0B1324] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Who I Am"
          title="About Me"
          subtitle="Helping Businesses Build, Grow & Succeed Online."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-6 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 bg-[#F4F7FB] dark:bg-[#0F1B33] border border-black/10 dark:border-white/10">
            <h3 className="text-lg sm:text-2xl font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              Practical Digital Solutions Under One Roof
            </h3>

            <div className="mt-3 sm:mt-5 space-y-3 sm:space-y-4 text-sm sm:text-base text-[#0B1324]/80 dark:text-white/85 leading-relaxed">
              <p>
                I&apos;m Ahmad Ali, a Digital Marketer and E-commerce Specialist
                passionate about helping businesses establish and grow their
                online presence. I combine website development, Shopify store
                creation, social media management, content strategy, and digital
                advertising to provide businesses with practical digital
                solutions.
              </p>
              <p>
                My goal is to help brands build professional online
                experiences, reach their target audiences, promote their
                products, and grow their businesses through effective digital
                strategies.
              </p>
            </div>

            <div className="mt-5 sm:mt-8">
              <a
                href={getWhatsAppUrl(
                  "Hello Ahmad! I read about your services on your portfolio and would like to work together on a project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl text-sm sm:text-base font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors shadow-sm border border-[#22D3EE]/25"
              >
                Let&apos;s Work Together
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Mobile Only: Single Highlight Card + Right-Side ">" Switcher */}
          <div className="md:hidden">
            <div className="flex items-stretch gap-2.5">
              <div className="flex-1 min-w-0 rounded-2xl p-4 bg-[#F4F7FB] dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 flex items-start gap-3">
                <div className="shrink-0 w-10 h-10 rounded-xl bg-[#2563EB]/10 dark:bg-[#070D19] border border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE]">
                  <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#1D4ED8] dark:text-[#60A5FA] leading-snug">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#0B1324]/75 dark:text-white/80 leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNext}
                aria-label={`Next highlight (${activeIndex + 1} of ${aboutHighlights.length})`}
                className="shrink-0 w-11 rounded-2xl bg-[#F4F7FB] dark:bg-[#0F1B33] border border-[#2563EB]/30 dark:border-[#22D3EE]/35 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] active:scale-95 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                  {activeIndex + 1}/{aboutHighlights.length}
                </span>
              </button>
            </div>

            {/* Mobile step dots */}
            <div className="mt-2.5 flex items-center justify-center gap-1.5">
              {aboutHighlights.map((item, idx) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${item.title}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "w-5 bg-[#2563EB] dark:bg-[#22D3EE]"
                      : "w-1.5 bg-black/20 dark:bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Tablet & Desktop: All Three Highlights Visible */}
          <div className="hidden md:grid lg:col-span-6 grid-cols-1 gap-4">
            {aboutHighlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl p-6 bg-[#F4F7FB] dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors flex items-start gap-4"
                >
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[#2563EB]/10 dark:bg-[#070D19] border border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#0B1324]/75 dark:text-white/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
