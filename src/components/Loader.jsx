import { motion } from "framer-motion";
import { siteConfig } from "../data/siteConfig";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#F4F7FB] dark:bg-[#070D19] text-[#0B1324] dark:text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center px-4 text-center">
        {/* Animated Logo Ring */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-4 border-t-[#22D3EE] border-r-[#2563EB] border-b-[#FBBF24] border-l-[#2563EB] shadow-lg shadow-[#22D3EE]/20"
            animate={{ rotate: 360 }}
            transition={{
              repeat: Infinity,
              duration: 1.4,
              ease: "linear",
            }}
          />
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#0B1324] dark:text-white">
            E<span className="text-[#FBBF24]">A</span>
          </span>
        </div>

        {/* Name */}
        <motion.h1
          className="mt-6 font-sans text-3xl font-extrabold tracking-tight text-[#0B1324] dark:text-white"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
        >
          {siteConfig.name}
        </motion.h1>

        {/* Title */}
        <motion.p
          className="mt-2 text-xs sm:text-sm font-semibold text-[#0891B2] dark:text-[#22D3EE]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          Digital Marketer · E-commerce Specialist · Web Developer
        </motion.p>

        {/* Loading Bar */}
        <div className="mt-7 w-64 h-1.5 bg-black/10 dark:bg-[#0F1B33] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#22D3EE] via-[#2563EB] to-[#FBBF24]"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: 1.4,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
