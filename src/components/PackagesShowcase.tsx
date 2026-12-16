import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  allPackages,
  roomPackages,
  poolPackages,
  hallPackages,
  packageDisclaimer,
  type HotelPackage,
  type PackageCategory,
} from "../data/packages";
import { buildWhatsAppLink } from "../data/hotel";

interface PackagesShowcaseProps {
  initialCategory?: "all" | PackageCategory;
  showTabs?: boolean;
}

const tabs: { id: "all" | PackageCategory; label: string }[] = [
  { id: "rooms", label: "Room Packages" },
  { id: "pool", label: "Swimming Pool" },
  { id: "halls", label: "Wedding & Function Halls" },
  { id: "all", label: "All Packages" },
];

function getPackagesByTab(tab: "all" | PackageCategory): HotelPackage[] {
  if (tab === "rooms") return roomPackages;
  if (tab === "pool") return poolPackages;
  if (tab === "halls") return hallPackages;
  return allPackages;
}

export default function PackagesShowcase({
  initialCategory = "rooms",
  showTabs = true,
}: PackagesShowcaseProps) {
  const [activeTab, setActiveTab] = useState<"all" | PackageCategory>(
    initialCategory
  );

  const visiblePackages = getPackagesByTab(activeTab);

  return (
    <div>
      {showTabs && (
        <div
          role="tablist"
          aria-label="Package Categories"
          className="mb-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                  isActive
                    ? "bg-forest-900 text-cream-50 shadow-soft"
                    : "border border-sand-300/80 bg-cream-50 text-charcoal-800 hover:border-forest-900/40 hover:bg-cream-200/70"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {visiblePackages.map((pkg) => {
            const whatsappHref = buildWhatsAppLink(pkg.enquiryMessage);
            const contactHref = `/contact?package=${encodeURIComponent(pkg.name)}`;

            return (
              <article
                key={pkg.id}
                className={`group relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                  pkg.featured
                    ? "bg-forest-900 text-cream-50 shadow-elevated ring-1 ring-gold-400/40"
                    : "bg-cream-50 text-charcoal-900 shadow-soft ring-1 ring-sand-200 hover:shadow-elevated"
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                        pkg.featured
                          ? "bg-gold-500/20 text-gold-300"
                          : "bg-sage-100 text-forest-800"
                      }`}
                    >
                      {pkg.categoryLabel}
                    </span>

                    {pkg.featured && (
                      <span className="rounded-full bg-gold-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-forest-950">
                        Popular Choice
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-serif text-2xl font-semibold leading-snug ${
                      pkg.featured ? "text-cream-50" : "text-forest-900"
                    }`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-medium uppercase tracking-[0.14em] ${
                      pkg.featured ? "text-gold-300/90" : "text-gold-600"
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      pkg.featured ? "text-cream-200/85" : "text-charcoal-600"
                    }`}
                  >
                    {pkg.description}
                  </p>

                  <div
                    className={`mt-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium ${
                      pkg.featured
                        ? "bg-forest-800 text-cream-100"
                        : "bg-cream-200/80 text-forest-900"
                    }`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <span>{pkg.capacity}</span>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-current/10 pt-5 text-sm">
                    {pkg.facilities.map((facility) => (
                      <li key={facility} className="flex items-start gap-2.5">
                        <svg
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.featured ? "text-gold-300" : "text-forest-700"
                          }`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        <span
                          className={
                            pkg.featured ? "text-cream-100/90" : "text-charcoal-800"
                          }
                        >
                          {facility}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 border-t border-current/10 pt-6">
                  <div className="mb-5 flex items-baseline justify-between gap-2">
                    <div>
                      <span
                        className={`font-serif text-3xl font-semibold ${
                          pkg.featured ? "text-cream-50" : "text-forest-900"
                        }`}
                      >
                        {pkg.samplePrice}
                      </span>
                      <span
                        className={`ml-1.5 block text-xs ${
                          pkg.featured ? "text-cream-200/75" : "text-charcoal-500"
                        }`}
                      >
                        {pkg.priceUnit}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                        pkg.featured
                          ? "bg-gold-500 text-forest-950 hover:bg-gold-400"
                          : "bg-forest-900 text-cream-50 hover:bg-forest-800"
                      }`}
                    >
                      WhatsApp Enquire
                    </a>
                    <a
                      href={contactHref}
                      className={`inline-flex items-center justify-center rounded-full border px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                        pkg.featured
                          ? "border-cream-50/25 text-cream-50 hover:bg-cream-50/10"
                          : "border-forest-900/20 text-forest-900 hover:border-forest-900 hover:bg-forest-900/5"
                      }`}
                    >
                      Details
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <p className="mt-8 text-center text-xs text-charcoal-500">
        {packageDisclaimer}
      </p>
    </div>
  );
}
