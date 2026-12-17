import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Globe,
  Megaphone,
  Share2,
  ShoppingBag,
  ShoppingCart,
  Store,
} from "lucide-react";
import { servicesData } from "../data/services";
import { getWhatsAppUrl } from "../data/siteConfig";
import SectionHeader from "./SectionHeader";

const iconMap = {
  Share2,
  Megaphone,
  ShoppingBag,
  Store,
  ShoppingCart,
  Globe,
};

function ServiceCard({ service, className = "" }) {
  const Icon = iconMap[service.icon] || Globe;
  const whatsappHref = getWhatsAppUrl(
    `Hello Ahmad! I visited your portfolio and I'm interested in your ${service.title} service. I would like to discuss my project with you.`
  );

  return (
    <article
      className={`group flex flex-col justify-between rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(37,99,235,0.18)] hover:bg-gradient-to-b hover:from-white hover:to-[#EEF4FF] dark:hover:from-[#132240] dark:hover:to-[#0F1B33] transition-all duration-200 ${className}`}
    >
      <div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 shrink-0 rounded-xl bg-[#2563EB]/10 dark:bg-[#070D19] border border-[#0891B2]/25 dark:border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE] group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-[#2563EB] transition-colors">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>

          <h3 className="text-base sm:text-lg font-bold text-[#1D4ED8] dark:text-[#60A5FA] leading-snug">
            {service.title}
          </h3>
        </div>

        <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-[#0B1324]/75 dark:text-white/80 leading-relaxed">
          {service.description}
        </p>

        <ul className="mt-3 sm:mt-3.5 pt-3 sm:pt-3.5 border-t border-black/5 dark:border-white/10 flex flex-wrap gap-1.5">
          {service.items.map((item) => (
            <li
              key={item}
              className="inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium bg-[#F4F7FB] dark:bg-[#070D19] text-[#0B1324]/85 dark:text-white/85 border border-black/5 dark:border-white/10"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3.5 sm:mt-4 pt-3 border-t border-black/5 dark:border-white/10">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors"
        >
          {service.ctaLabel}
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % servicesData.length);
  };

  const activeService = servicesData[activeIndex];

  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-20 bg-[#F4F7FB] dark:bg-[#070D19] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Services"
          title="What I Can Do For Your Business"
          subtitle="Complete Digital Solutions to Build, Manage & Grow Your Business."
        />

        {/* Mobile Only: Single Service Card + Right-Side ">" Switcher */}
        <div className="md:hidden">
          <div className="flex items-stretch gap-2.5">
            <ServiceCard service={activeService} className="flex-1 min-w-0" />

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next service (${activeIndex + 1} of ${servicesData.length})`}
              className="shrink-0 w-11 rounded-2xl bg-white dark:bg-[#0F1B33] border border-[#2563EB]/30 dark:border-[#22D3EE]/35 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] active:scale-95 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                {activeIndex + 1}/{servicesData.length}
              </span>
            </button>
          </div>

          <div className="mt-3 flex items-center justify-center gap-1.5">
            {servicesData.map((service, idx) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${service.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "w-5 bg-[#2563EB] dark:bg-[#22D3EE]"
                    : "w-1.5 bg-black/20 dark:bg-white/25"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: All Six Services Visible */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
