const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Ahmad! I visited your portfolio and I'm interested in your digital services. I would like to discuss a project with you.";

export const siteConfig = {
  name: "Ahmad Ali",
  brandLeft: "ECOM WITH",
  brandHighlight: "AHMAD",
  fullBrand: "ECOM WITH AHMAD",
  tagline: "Building Digital Experiences. Growing Online Businesses.",
  roles: ["Digital Marketer", "E-commerce Specialist", "Web Developer"],
  email: "ahmadicp1050@gmail.com",
  phoneDisplay: "03409658001",
  phoneHref: "tel:+923409658001",
  whatsappBaseUrl: "https://wa.me/923409658001",
  whatsappDefaultMessage: DEFAULT_WHATSAPP_MESSAGE,
  location: "Peshawar, Pakistan",
  assets: {
    brandLogo: "/images/brand-logo.png",
    brandLogoLight: "/images/brand-logo-light.png",
    profileImage: "/images/ahmad-profile.png",
    showcaseVideo: "/videos/social-media-growth.mp4",
    showcasePoster: "/images/social-media-poster.png",
  },
  // EmailJS configuration (overridable via VITE_EMAILJS_* in .env)
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_ymux81j",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_m47809n",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "judyXKNJuV8E_fX1u",
  },
  // Optional Formspree fallback endpoint
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || "",
  socials: [
    {
      name: "TikTok",
      href: "https://www.tiktok.com/@ecomwithahmad_7?is_from_webapp=1&sender_device=pc",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/ecomwithahmad_7/",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ahmad-ali631/",
    },
  ],
  navLinks: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],
};

export function getWhatsAppUrl(customMessage) {
  const message = customMessage || siteConfig.whatsappDefaultMessage;
  return `${siteConfig.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
