import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "../data/siteConfig";
import SectionHeader from "./SectionHeader";
import { WhatsAppIcon } from "./SocialIcons";

const serviceOptions = [
  "Social Media Management",
  "Social Media Marketing",
  "Meta Ads",
  "TikTok Marketing",
  "E-commerce Management",
  "Shopify Store Development",
  "E-commerce Website Development",
  "Website Development",
  "Other",
];

const initialFormState = {
  fullName: "",
  email: "",
  subject: "",
  service: "",
  details: "",
};

function validateForm(values) {
  const errors = {};
  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  const emailTrimmed = values.email.trim();
  if (!emailTrimmed) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) {
    errors.subject = "Please enter a subject for your inquiry.";
  }
  if (!values.service) {
    errors.service = "Please select a service.";
  }
  if (!values.details.trim() || values.details.trim().length < 10) {
    errors.details = "Please provide at least 10 characters describing your project.";
  }
  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({
    status: "idle", // idle | submitting | success | unconfigured | error
    message: "",
  });

  const buildMailtoHref = () => {
    const subjectText = formData.subject.trim()
      ? `[${formData.service || "Portfolio Inquiry"}] ${formData.subject.trim()}`
      : "Portfolio Project Inquiry";
    const bodyLines = [
      `Full Name: ${formData.fullName || "-"}`,
      `Email: ${formData.email || "-"}`,
      `Service Required: ${formData.service || "-"}`,
      "",
      "Project Details:",
      formData.details || "-",
    ];
    return `mailto:${siteConfig.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (submitState.status !== "idle") {
      setSubmitState({ status: "idle", message: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: "error",
        message: "Please review and complete all required fields.",
      });
      return;
    }

    const { serviceId, templateId, publicKey } = siteConfig.emailjs;
    const trimmedPublicKey = (publicKey || "").trim();
    const endpoint = (siteConfig.formspreeEndpoint || "").trim();

    if (!trimmedPublicKey && !endpoint) {
      setSubmitState({
        status: "unconfigured",
        message:
          `EmailJS Service (${serviceId}) & Template (${templateId}) are linked, but your EmailJS Public Key is still missing. Add VITE_EMAILJS_PUBLIC_KEY in .env (or siteConfig.js), or send directly via Email App / WhatsApp below.`,
      });
      return;
    }

    setSubmitState({ status: "submitting", message: "" });
    try {
      if (trimmedPublicKey) {
        const templateParams = {
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          reply_to: formData.email.trim(),
          title: formData.subject.trim(),
          service: formData.service,
          message: `Service Required: ${formData.service}\n\n${formData.details.trim()}`,
        };

        await emailjs.send(serviceId, templateId, templateParams, {
          publicKey: trimmedPublicKey,
        });

        setSubmitState({
          status: "success",
          message:
            "Thank you! Your message has been sent via EmailJS. Ahmad will get back to you shortly.",
        });
        setFormData(initialFormState);
        setErrors({});
        return;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          service: formData.service,
          message: formData.details.trim(),
        }),
      });

      if (response.ok) {
        setSubmitState({
          status: "success",
          message:
            "Thank you! Your message has been sent successfully. I will get back to you shortly.",
        });
        setFormData(initialFormState);
        setErrors({});
      } else {
        setSubmitState({
          status: "error",
          message:
            "Unable to deliver your message right now. Please use the email app or WhatsApp fallback below.",
        });
      }
    } catch (err) {
      const reason =
        err && typeof err === "object" && "text" in err && err.text
          ? ` (${err.text})`
          : "";
      setSubmitState({
        status: "error",
        message: `Failed to send message via EmailJS${reason}. Please verify your EmailJS Public Key or use the Email App / WhatsApp fallback below.`,
      });
    }
  };

  const inputBaseClass =
    "w-full min-w-0 rounded-xl px-2.5 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm bg-[#F4F7FB] dark:bg-[#050A14] text-[#0B1324] dark:text-white placeholder:text-[#0B1324]/45 dark:placeholder:text-white/40 border transition-colors";

  return (
    <section
      id="contact"
      className="py-10 sm:py-16 lg:py-20 bg-[#F4F7FB] dark:bg-[#070D19] border-b border-black/5 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something Great Together"
          subtitle="Have a project in mind? Let's discuss how I can help your business grow."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
          {/* Left Column — Contact Information */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl p-4 sm:p-6 bg-white dark:bg-[#0F1B33] border border-black/10 dark:border-white/10 space-y-3 sm:space-y-4">
              <div>
                <h3 className="text-base sm:text-xl font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                  Contact Information
                </h3>
                <p className="hidden sm:block mt-1 text-xs sm:text-sm text-[#0B1324]/75 dark:text-white/80 leading-snug">
                  Reach out directly via email, phone, or WhatsApp to discuss
                  your store, website, or marketing campaign.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 sm:gap-2.5">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="col-span-2 sm:col-span-1 group flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F4F7FB] dark:bg-[#070D19] border border-black/10 dark:border-white/10 hover:border-[#0891B2] dark:hover:border-[#22D3EE] transition-colors"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#2563EB]/10 dark:bg-[#0F1B33] border border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE] shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#0B1324]/60 dark:text-white/60">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA] group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] break-all transition-colors">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.phoneHref}
                  className="group flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F4F7FB] dark:bg-[#070D19] border border-black/10 dark:border-white/10 hover:border-[#25D366] transition-colors min-w-0"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-center text-[#128C7E] dark:text-[#25D366] shrink-0">
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#0B1324]/60 dark:text-white/60 truncate">
                      Phone
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#1D4ED8] dark:text-[#60A5FA] group-hover:text-[#128C7E] dark:group-hover:text-[#25D366] truncate transition-colors">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 rounded-xl bg-[#F4F7FB] dark:bg-[#070D19] border border-black/10 dark:border-white/10 min-w-0">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#2563EB]/10 dark:bg-[#0F1B33] border border-[#22D3EE]/30 flex items-center justify-center text-[#0891B2] dark:text-[#22D3EE] shrink-0">
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#0B1324]/60 dark:text-white/60 truncate">
                      Location
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#0B1324] dark:text-white truncate">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#25D366] text-[#05180E] hover:bg-[#1EBE5B] transition-colors shadow-[0_8px_22px_rgba(37,211,102,0.28)]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Chat Directly on WhatsApp
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Contact Form */}
          <div className="lg:col-span-7 rounded-2xl p-4 sm:p-6 bg-white dark:bg-[#0F1B33] border border-black/10 dark:border-white/10">
            <h3 className="text-base sm:text-xl font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
              Send a Project Inquiry
            </h3>
            <p className="hidden sm:block mt-1 text-xs sm:text-sm text-[#0B1324]/75 dark:text-white/80">
              Share your requirements below and let&apos;s plan the right
              solution for your business.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3.5"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                <div className="min-w-0">
                  <label
                    htmlFor="fullName"
                    className="block text-[11px] sm:text-sm font-semibold text-[#0B1324] dark:text-white mb-1 sm:mb-1.5"
                  >
                    Full Name <span className="text-[#D97706] dark:text-[#FBBF24]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBaseClass} ${
                      errors.fullName
                        ? "border-red-500"
                        : "border-black/15 dark:border-white/15 focus:border-[#0891B2] dark:focus:border-[#22D3EE]"
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="email"
                    className="block text-[11px] sm:text-sm font-semibold text-[#0B1324] dark:text-white mb-1 sm:mb-1.5"
                  >
                    Email <span className="text-[#D97706] dark:text-[#FBBF24]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBaseClass} ${
                      errors.email
                        ? "border-red-500"
                        : "border-black/15 dark:border-white/15 focus:border-[#0891B2] dark:focus:border-[#22D3EE]"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                <div className="min-w-0">
                  <label
                    htmlFor="subject"
                    className="block text-[11px] sm:text-sm font-semibold text-[#0B1324] dark:text-white mb-1 sm:mb-1.5"
                  >
                    Subject <span className="text-[#D97706] dark:text-[#FBBF24]">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g., Shopify Store Setup"
                    aria-invalid={Boolean(errors.subject)}
                    className={`${inputBaseClass} ${
                      errors.subject
                        ? "border-red-500"
                        : "border-black/15 dark:border-white/15 focus:border-[#0891B2] dark:focus:border-[#22D3EE]"
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="service"
                    className="block text-[11px] sm:text-sm font-semibold text-[#0B1324] dark:text-white mb-1 sm:mb-1.5"
                  >
                    Service <span className="text-[#D97706] dark:text-[#FBBF24]">*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={formData.service}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.service)}
                    className={`${inputBaseClass} ${
                      errors.service
                        ? "border-red-500"
                        : "border-black/15 dark:border-white/15 focus:border-[#0891B2] dark:focus:border-[#22D3EE]"
                    }`}
                  >
                    <option value="">Select a service</option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="details"
                  className="block text-[11px] sm:text-sm font-semibold text-[#0B1324] dark:text-white mb-1 sm:mb-1.5"
                >
                  Project Details <span className="text-[#D97706] dark:text-[#FBBF24]">*</span>
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={2}
                  required
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Tell me about your business, goals, timeline, and what you want to build or promote..."
                  aria-invalid={Boolean(errors.details)}
                  className={`${inputBaseClass} sm:min-h-[80px] resize-y ${
                    errors.details
                      ? "border-red-500"
                      : "border-black/15 dark:border-white/15 focus:border-[#0891B2] dark:focus:border-[#22D3EE]"
                  }`}
                />
                {errors.details && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.details}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              {submitState.status === "success" && (
                <div
                  role="status"
                  className="p-4 rounded-2xl bg-[#22D3EE]/10 border border-[#22D3EE]/40 flex items-start gap-3 text-sm text-[#0891B2] dark:text-[#22D3EE]"
                >
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {(submitState.status === "error" ||
                submitState.status === "unconfigured") && (
                <div
                  role="alert"
                  className="p-4 rounded-2xl bg-[#F59E0B]/10 border border-[#FBBF24]/35 text-sm text-[#0B1324] dark:text-white space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="w-5 h-5 shrink-0 mt-0.5 text-[#D97706] dark:text-[#FBBF24]"
                      aria-hidden="true"
                    />
                    <span>{submitState.message}</span>
                  </div>
                  <div className="flex flex-wrap gap-3 pl-8">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Send via Email App
                    </a>
                    <a
                      href={getWhatsAppUrl(
                        `Hello Ahmad! My name is ${formData.fullName || "a visitor"} (${formData.email || "email not provided"}). Service: ${formData.service || "General Inquiry"}. Subject: ${formData.subject || "-"}. Details: ${formData.details || "-"}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border border-[#25D366]/60 text-[#128C7E] dark:text-[#25D366] hover:bg-[#25D366] hover:text-[#05180E] transition-colors"
                    >
                      Send via WhatsApp
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5">
                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer border border-[#22D3EE]/25"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  {submitState.status === "submitting"
                    ? "Sending..."
                    : "Send Message"}
                </button>

                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:text-[#0891B2] dark:hover:text-[#22D3EE] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Or send via email app (mailto)
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
