import { getWhatsAppUrl } from "../data/siteConfig";
import { WhatsAppIcon } from "./SocialIcons";

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group">
      <span
        role="tooltip"
        className="pointer-events-none absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold bg-[#0F1B33] text-white border border-[#25D366]/50 shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity hidden sm:inline-block"
      >
        Chat with Ahmad
      </span>
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ahmad on WhatsApp"
        title="Chat with Ahmad"
        className="flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_32px_rgba(37,211,102,0.55)] border-2 border-white/30 dark:border-[#070D19] transition-colors"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
