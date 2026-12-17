import { useRef, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CalendarClock,
  ChevronRight,
  Film,
  Megaphone,
  Pause,
  Play,
  Share2,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "../data/siteConfig";
import SectionHeader from "./SectionHeader";
import { InstagramIcon } from "./SocialIcons";

const supportingHighlights = [
  {
    title: "Content Strategy & Creation",
    description:
      "Consistent Instagram posts, Reels, TikTok short-form videos, and product showcases tailored to your brand.",
    icon: Sparkles,
  },
  {
    title: "Organic Social Media Growth",
    description:
      "Structured content scheduling, platform optimization, and audience engagement that build long-term trust.",
    icon: TrendingUp,
  },
  {
    title: "Paid Advertising & Promotion",
    description:
      "Targeted Meta and TikTok ad campaigns designed to put your products in front of ready-to-buy audiences.",
    icon: Megaphone,
  },
];

const showcasePillars = [
  { label: "Instagram Posts & Reels", icon: InstagramIcon },
  { label: "TikTok Short-Form Videos", icon: Film },
  { label: "Content Scheduling", icon: CalendarClock },
  { label: "Meta Ads & Store Growth", icon: BarChart3 },
];

function HighlightCard({ item, className = "" }) {
  const Icon = item.icon;
  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 bg-white dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 shrink-0 rounded-lg bg-[#2563EB]/10 dark:bg-[#070D19] border border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE]">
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

export default function VideoShowcase() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoMissing, setVideoMissing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % supportingHighlights.length);
  };

  const activeHighlight = supportingHighlights[activeIndex];

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <section
      id="social-showcase"
      className="py-12 sm:py-16 lg:py-20 bg-[#F4F7FB] dark:bg-[#070D19] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Social Media Growth"
          title="How We Grow Businesses on Social Media"
          subtitle="From Content Creation to Brand Awareness and Product Promotion."
        />

        {/* Compact Showcase Container */}
        <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden border border-black/10 dark:border-white/15 bg-[#0F1B33] shadow-xl">
          {!videoMissing ? (
            <div className="relative aspect-video max-h-[420px] w-full bg-[#050A14]">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                controls
                playsInline
                preload="metadata"
                poster={siteConfig.assets.showcasePoster}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                onError={() => setVideoMissing(true)}
                aria-label="Social media marketing and e-commerce brand growth showcase video"
              >
                <source
                  src={siteConfig.assets.showcaseVideo}
                  type="video/mp4"
                  onError={() => setVideoMissing(true)}
                />
                Your browser does not support HTML5 video playback.
              </video>

              {/* Accessible Custom Play/Pause Control Overlay */}
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause showcase video" : "Play showcase video"}
                className={`absolute top-3 right-3 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  isPlaying
                    ? "bg-[#050A14]/85 text-white border-white/20 hover:border-[#22D3EE]"
                    : "bg-[#2563EB] text-white border-[#22D3EE]/35 hover:bg-[#1D4ED8]"
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Play Showcase
                  </>
                )}
              </button>
            </div>
          ) : (
            /* Compact visual showcase fallback when local MP4 asset is not yet added */
            <div className="w-full flex flex-col justify-between gap-3 sm:gap-4 p-4 sm:p-6 bg-gradient-to-br from-[#0F1B33] via-[#0B1324] to-[#050A14] text-white">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#070D19] text-[#22D3EE] border border-[#22D3EE]/35">
                  <Share2 className="w-3.5 h-3.5 text-[#FBBF24]" aria-hidden="true" />
                  Social Media &amp; E-commerce Showcase
                </span>
                <span className="text-[11px] text-white/65 font-mono">
                  16:9 Media Ready
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-lg sm:text-2xl text-[#60A5FA] max-w-2xl">
                  Turning Social Content Into E-commerce Brand Visibility
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-white/80 max-w-2xl leading-snug">
                  Coordinated content production, Facebook &amp; Instagram
                  campaigns, TikTok product showcases, and Meta ad execution.
                </p>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {showcasePillars.map((pillar) => {
                    const PillarIcon = pillar.icon;
                    return (
                      <div
                        key={pillar.label}
                        className="rounded-xl px-3 py-2.5 bg-white/5 border border-white/10 flex items-center gap-2.5"
                      >
                        <PillarIcon
                          className="w-4 h-4 shrink-0 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span className="text-xs font-medium text-white/90 leading-tight">
                          {pillar.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/65">
                <span>
                  Replaceable asset:{" "}
                  <code className="text-[#FBBF24]">
                    public/videos/social-media-growth.mp4
                  </code>
                </span>
                <span>Instagram · TikTok · Facebook · Meta Ads</span>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Only: Single Highlight Card + Right-Side ">" Switcher */}
        <div className="md:hidden max-w-5xl mx-auto mt-4">
          <div className="flex items-stretch gap-2.5">
            <HighlightCard item={activeHighlight} className="flex-1 min-w-0" />

            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next highlight (${activeIndex + 1} of ${supportingHighlights.length})`}
              className="shrink-0 w-11 rounded-2xl bg-white dark:bg-[#0F1B33] border border-[#2563EB]/30 dark:border-[#22D3EE]/35 text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:text-[#0891B2] dark:hover:text-[#22D3EE] active:scale-95 transition-all flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-semibold text-[#0891B2] dark:text-[#22D3EE]">
                {activeIndex + 1}/{supportingHighlights.length}
              </span>
            </button>
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-1.5">
            {supportingHighlights.map((item, idx) => (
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

        {/* Tablet & Desktop: All Three Supporting Highlights Visible */}
        <div className="hidden md:grid max-w-5xl mx-auto mt-5 md:grid-cols-3 gap-4">
          {supportingHighlights.map((item) => (
            <HighlightCard key={item.title} item={item} />
          ))}
        </div>

        {/* Showcase CTA */}
        <div className="mt-7 text-center">
          <a
            href={getWhatsAppUrl(
              "Hello Ahmad! I watched your social media growth showcase and would like to grow my business on social media."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors shadow-[0_8px_24px_rgba(37,99,235,0.28)] border border-[#22D3EE]/25"
          >
            Grow Your Business With Me
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
