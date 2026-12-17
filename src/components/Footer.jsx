import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "../data/siteConfig";
import BrandLogo from "./BrandLogo";
import { getSocialIcon } from "./SocialIcons";

const footerServices = [
  "Digital Marketing",
  "Social Media Management",
  "Shopify Development",
  "E-commerce Solutions",
  "Website Development",
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white dark:bg-[#050A14] text-[#0B1324] dark:text-white pt-10 pb-6 sm:pt-12 sm:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 pb-8 sm:pb-10 border-b border-black/10 dark:border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo />

            <p className="mt-3 text-xs sm:text-sm text-[#0B1324]/75 dark:text-white/75 max-w-sm leading-relaxed">
              {siteConfig.tagline}
            </p>

            {/* Social Media */}
            <div className="mt-4 flex items-center gap-2.5">
              {siteConfig.socials.map((social) => {
                const Icon = getSocialIcon(social.name);
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} profile`}
                    title={social.name}
                    className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-black/10 dark:border-white/15 bg-[#F4F7FB] dark:bg-[#0F1B33] text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors"
                  >
                    {Icon && <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Three Link Columns in One Row (Mobile + Desktop) */}
          <div className="lg:col-span-8 grid grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
            {/* Quick Links */}
            <div className="min-w-0">
              <h3 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                Quick Links
              </h3>
              <ul className="mt-2.5 sm:mt-4 space-y-1.5 sm:space-y-2.5">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-[11px] sm:text-sm text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors leading-snug block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="min-w-0">
              <h3 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                Services
              </h3>
              <ul className="mt-2.5 sm:mt-4 space-y-1.5 sm:space-y-2.5">
                {footerServices.map((service) => (
                  <li key={service}>
                    <a
                      href="#services"
                      className="text-[11px] sm:text-sm text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors leading-snug block"
                    >
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="min-w-0">
              <h3 className="text-[11px] sm:text-sm font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-[#60A5FA]">
                Contact
              </h3>
              <ul className="mt-2.5 sm:mt-4 space-y-2 sm:space-y-3 text-[11px] sm:text-sm text-[#0B1324]/80 dark:text-white/80">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-start gap-1.5 sm:gap-2.5 text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors break-all leading-snug"
                  >
                    <Mail
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0 text-[#0891B2] dark:text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.phoneHref}
                    className="inline-flex items-center gap-1.5 sm:gap-2.5 text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors leading-snug"
                  >
                    <Phone
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-[#0891B2] dark:text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.phoneDisplay}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-1.5 sm:gap-2.5 leading-snug">
                  <MapPin
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 shrink-0 text-[#D97706] dark:text-[#FBBF24]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.location}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-5 sm:pt-7 flex flex-row flex-wrap items-center justify-between gap-3">
          <p className="text-[11px] sm:text-sm text-[#0B1324]/65 dark:text-white/70">
            © 2026 Ahmad Ali. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#2563EB]/30 dark:border-[#60A5FA]/35 bg-[#F4F7FB] dark:bg-[#0F1B33] text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors cursor-pointer"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
