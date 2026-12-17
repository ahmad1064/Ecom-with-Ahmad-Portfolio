import { siteConfig } from "../data/siteConfig";

export default function BrandLogo() {
  return (
    <a
      href="#home"
      className="inline-flex items-center shrink-0 bg-transparent transition-opacity hover:opacity-90"
      aria-label="Ecom With Ahmad Home"
    >
      <img
        src={siteConfig.assets.brandLogoLight}
        alt="Ecom With Ahmad"
        className="block dark:hidden h-[42px] sm:h-[44px] w-auto object-contain"
      />
      <img
        src={siteConfig.assets.brandLogo}
        alt="Ecom With Ahmad"
        className="hidden dark:block h-[42px] sm:h-[44px] w-auto object-contain"
      />
    </a>
  );
}
