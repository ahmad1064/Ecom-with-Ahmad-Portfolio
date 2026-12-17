import { useState } from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaEye,
  FaInstagram,
  FaLinkedin,
  FaPaperPlane,
  FaTiktok,
  FaUser,
} from "react-icons/fa";
import { siteConfig, getWhatsAppUrl } from "../data/siteConfig";

const socialIconMap = {
  TikTok: FaTiktok,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedin,
};

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[70vh] lg:min-h-[76vh] flex items-center pt-10 sm:pt-12 lg:pt-14 pb-10 sm:pb-12 lg:pb-14 overflow-hidden bg-[#F4F7FB] dark:bg-[#070D19] text-[#0B1324] dark:text-white transition-colors duration-300 border-b border-black/5 dark:border-white/10"
    >
      {/* Subtle Background Glows */}
      <div
        aria-hidden="true"
        className="absolute w-[400px] h-[400px] bg-[#22D3EE]/12 dark:bg-[#22D3EE]/15 rounded-full blur-[120px] pointer-events-none -top-20 -left-20"
      />
      <div
        aria-hidden="true"
        className="absolute w-[350px] h-[350px] bg-[#2563EB]/12 dark:bg-[#2563EB]/18 rounded-full blur-[120px] pointer-events-none bottom-0 right-0"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-8 items-center w-full">
        {/* Left Column: Intro & Bio */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1 space-y-3.5 lg:pr-2"
        >
          {/* Line 1: Hi, I'm */}
          <p className="text-[#D97706] dark:text-[#FBBF24] font-bold text-lg sm:text-xl tracking-wide uppercase">
            Hi, I&apos;m
          </p>

          {/* Line 2: Ahmad Ali */}
          <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#0B1324] dark:text-white leading-tight">
            {siteConfig.name}
          </h1>

          {/* Animated Titles */}
          <div className="text-xl sm:text-2xl font-bold text-[#0891B2] dark:text-[#22D3EE] min-h-[2.25rem] flex items-center justify-center lg:justify-start">
            <TypeAnimation
              sequence={[
                "Digital Marketer",
                2000,
                "E-commerce Specialist",
                2000,
                "Shopify Store Developer",
                2000,
                "Web Developer",
                2000,
              ]}
              speed={45}
              repeat={Infinity}
            />
          </div>

          {/* Short Concise Description */}
          <p className="text-[#0B1324]/80 dark:text-white/85 text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 pt-1">
            I help businesses build a powerful online presence through
            professional website development, Shopify store creation, social
            media management, and result-driven digital marketing.
          </p>

          {/* Buttons: Hire Me & View My Work */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3.5 pt-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:from-[#1D4ED8] hover:to-[#0E7490] text-white font-bold px-7 py-3 rounded-full shadow-md shadow-[#2563EB]/25 hover:shadow-[#22D3EE]/30 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer text-sm"
            >
              <FaPaperPlane className="text-xs" aria-hidden="true" />
              <span>Hire Me</span>
            </a>

            <button
              type="button"
              onClick={scrollToProjects}
              className="flex items-center gap-2 border-2 border-[#0891B2] dark:border-[#22D3EE] text-[#1D4ED8] dark:text-[#60A5FA] hover:bg-[#0891B2] hover:text-white dark:hover:bg-[#22D3EE] dark:hover:text-[#070D19] font-bold px-7 py-3 rounded-full hover:-translate-y-0.5 active:translate-y-0 transition-all text-sm cursor-pointer"
            >
              <FaEye className="text-xs" aria-hidden="true" />
              <span>View My Work</span>
            </button>
          </div>

          {/* Social Links with "Connect Him:" label */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-3 text-base">
            <span className="text-xs font-bold text-[#0B1324]/75 dark:text-white/80 uppercase tracking-wider">
              Connect Him:
            </span>
            <div className="flex gap-2.5">
              {siteConfig.socials.map((social) => {
                const Icon = socialIconMap[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="w-9 h-9 rounded-full bg-white dark:bg-[#0F1B33] border border-black/15 dark:border-white/15 flex items-center justify-center text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0891B2] dark:hover:text-[#22D3EE] hover:border-[#0891B2] dark:hover:border-[#22D3EE] hover:-translate-y-1 transition-all shadow-sm"
                  >
                    {Icon && <Icon aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column: Profile Image */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-2"
        >
          <div className="relative w-64 sm:w-80 lg:w-[370px] aspect-square">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#22D3EE]/20 to-[#2563EB]/25 blur-2xl"
            />
            <div className="relative z-10 w-full h-full">
              {!imageFailed ? (
                <img
                  src={siteConfig.assets.profileImage}
                  alt="Ahmad Ali"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_35px_rgba(0,0,0,0.45)]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center rounded-2xl bg-gradient-to-b from-[#0F1B33] to-[#070D19]">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border border-[#22D3EE]/40 bg-[#070D19] flex items-center justify-center text-[#60A5FA] mb-3">
                    <FaUser className="text-2xl sm:text-3xl" aria-hidden="true" />
                  </div>
                  <p className="font-display font-bold text-base sm:text-lg text-[#60A5FA]">
                    {siteConfig.name}
                  </p>
                  <p className="text-xs font-semibold text-[#FBBF24]">
                    {siteConfig.fullBrand}
                  </p>
                  <p className="mt-2 text-[10px] sm:text-xs text-white/65 max-w-[180px] leading-snug">
                    Add photo at{" "}
                    <code className="text-[#22D3EE]">
                      public/images/ahmad-profile.png
                    </code>
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
