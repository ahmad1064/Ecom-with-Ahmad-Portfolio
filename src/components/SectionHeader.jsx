export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) {
  const isCenter = align === "center";

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? "text-center max-w-3xl mx-auto" : "max-w-2xl"
      }`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 border bg-[#2563EB]/10 text-[#0891B2] border-[#0891B2]/30 dark:bg-[#0F1B33] dark:text-[#22D3EE] dark:border-[#22D3EE]/30 ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#D97706] dark:bg-[#FBBF24]"
            aria-hidden="true"
          />
          {eyebrow}
        </div>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-[#1D4ED8] dark:text-[#60A5FA] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-[#0B1324]/75 dark:text-white/80 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
