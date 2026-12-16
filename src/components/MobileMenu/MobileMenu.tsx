import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { navigationItems, hotelInfo, buildWhatsAppLink } from "../../data/hotel";

interface MobileMenuProps {
  currentPath: string;
  logoSrc: string;
}

export default function MobileMenu({ currentPath, logoSrc }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const whatsappUrl = buildWhatsAppLink(
    "Hello Sanoda Garden Hotel, I would like to enquire about rooms, swimming pool, or hall bookings."
  );

  const drawer = (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[90] bg-forest-950/65 backdrop-blur-sm"
          />

          <motion.aside
            key="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed inset-y-0 right-0 z-[100] flex h-[100dvh] w-full max-w-sm flex-col bg-forest-950 text-cream-50 shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-cream-50/10 px-6 py-5">
              <a
                href="/"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-3"
              >
                <span className="h-10 w-10 overflow-hidden rounded-full bg-cream-50 p-1">
                  <img
                    src={logoSrc}
                    alt="Sanoda Garden Hotel Emblem"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-serif text-xl font-semibold uppercase tracking-[0.14em] text-cream-50">
                    Sanoda
                  </span>
                  <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-300">
                    Garden Hotel
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-50/20 text-cream-50 transition hover:bg-cream-50/10"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-8">
              <ul className="space-y-2">
                {navigationItems.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? currentPath === "/"
                      : currentPath.startsWith(item.href);

                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx, duration: 0.25 }}
                    >
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-serif text-2xl transition ${
                          isActive
                            ? "bg-forest-800/90 text-gold-300"
                            : "text-cream-50/90 hover:bg-forest-900 hover:text-cream-50"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-gold-400" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-8 space-y-3 border-t border-cream-50/10 pt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-500 px-6 py-3.5 text-sm font-semibold text-forest-950 shadow-gold transition hover:bg-gold-400"
                >
                  WhatsApp Enquiry
                </a>
                <a
                  href={hotelInfo.phones[0].href}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-cream-50/25 px-6 py-3 text-sm font-medium text-cream-50 transition hover:bg-cream-50/10"
                >
                  Call {hotelInfo.phones[0].display}
                </a>
              </div>
            </nav>

            <div className="shrink-0 border-t border-cream-50/10 px-6 py-5 text-xs text-cream-200/75">
              <p>{hotelInfo.address.full}</p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/25 bg-current/5 transition hover:bg-current/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h11" />
        </svg>
      </button>

      {mounted && createPortal(drawer, document.body)}
    </>
  );
}
