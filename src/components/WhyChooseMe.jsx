import { useState } from "react";
import {
  Briefcase,
  ChevronRight,
  Compass,
  Laptop,
  Layers,
  MessageSquare,
  ShoppingBag,
} from "lucide-react";
import SectionHeader from "./SectionHeader";

const benefits = [
  {
    title: "Complete Digital Solutions",
    description:
      "From brand setup to storefront launch and promotional campaigns, every stage is aligned.",
    icon: Layers,
  },
  {
    title: "Website & Marketing Under One Roof",
    description:
      "Avoid disconnected agencies by pairing technical web development with growth marketing.",
    icon: Briefcase,
  },
  {
    title: "E-commerce & Shopify Expertise",
    description:
      "Hands-on experience setting up Shopify stores, organizing collections, and optimizing storefronts.",
    icon: ShoppingBag,
  },
  {
    title: "Responsive & Modern Web Design",
    description:
      "Clean interfaces engineered to look sharp and perform smoothly on mobile, tablet, and desktop.",
    icon: Laptop,
  },
  {
    title: "Business-Focused Strategies",
    description:
      "Every layout, product page, and ad campaign is built around practical business goals.",
    icon: Compass,
  },
  {
    title: "Professional Communication",
    description:
      "Clear timelines, transparent updates, and responsive collaboration for international clients.",
    icon: MessageSquare,
  },
];

function BenefitCard({ item, className = "" }) {
  const Icon = item.icon;
  return (
    <div
      className={`group rounded-2xl p-4 sm:p-5 bg-[#F4F7FB] dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors flex flex-col ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 shrink-0 rounded-lg bg-[#2563EB]/10 dark:bg-[#070D19] border border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors">
          <Icon className="w-4 h-4" aria-hidden="true" />
        </div>

        <h3 className="text-base font-bold text-[#1D4ED8] dark:text-[#60A5FA] leading-snug">
          {item.title}
        </h3>
      </div>

      <p className="mt-2 text-xs sm:text-sm text-[#0B1324]/75 dark:text-white/80 leading-snug">
        {item.description}
      </p>
    </div>
  );
}

export default function WhyChooseMe() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % benefits.length);
  };

  const activeBenefit = benefits[activeIndex];

  return (
    <section
      id="why-choose-me"
      className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#0B1324] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Value Proposition"
          title="Why Work With Me?"
          subtitle="Reliable execution, clear communication, and integrated digital capabilities tailored for modern businesses."
        />

        {/* Mobile Only: Single Benefit Card + Right-Side ">" Switcher */}
        <div className="md:hidden">
          <div className="flex items-stretch gap-2.5">
            <BenefitCard item={activeBenefit} className="flex-1 min-w-0" />

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next benefit (${activeIndex + 1} of ${benefits.length})`}
              className="shrink-0 w-11 rounded-2xl bg-[#F4F7FB] dark:bg-[#0F1B33] border border-[#2563EB]/30 dark:border-[#22D3EE]/35 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] active:scale-95 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                {activeIndex + 1}/{benefits.length}
              </span>
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {benefits.map((item, idx) => (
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

        {/* Tablet & Desktop: All Six Benefits Visible */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((item) => (
            <BenefitCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
