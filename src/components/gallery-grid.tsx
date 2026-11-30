"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Play } from "lucide-react";

export interface GalleryEntry {
  id: string;
  title: string | null;
  type: string;
  url: string;
  thumbnail: string | null;
  category: string | null;
}

export function GalleryGrid({ items }: { items: GalleryEntry[] }) {
  const [active, setActive] = useState<GalleryEntry | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  // Modal behaviour (WCAG 2.1.1, 2.1.2, 2.4.3): focus the close button,
  // close on Escape, keep Tab inside, and return focus when it closes.
  useEffect(() => {
    if (!active) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "Tab") {
        const dlg = closeRef.current?.closest('[role="dialog"]');
        const els = dlg?.querySelectorAll<HTMLElement>(
          "button, video, [href], [tabindex]:not([tabindex='-1'])",
        );
        if (!els || els.length === 0) return;
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [active]);

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {items.map((item, i) => {
          const bg = item.thumbnail || item.url;
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setActive(item);
              }}
              aria-label={`Open ${item.type === "video" ? "video" : "image"}: ${item.title ?? "gallery item"}`}
              className="group relative block w-full overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-deepblue-700 to-navy">
                {bg && (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${bg})` }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                {item.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                      <Play className="h-6 w-6 fill-white text-white" />
                    </span>
                  </span>
                )}
                {item.title && (
                  <span className="absolute bottom-3 left-3 right-3 translate-y-2 text-left text-sm font-medium text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    {item.title}
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title ?? "Gallery item"}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <button
              ref={closeRef}
              onClick={() => setActive(null)}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl"
            >
              {active.type === "video" ? (
                <video src={active.url} controls className="h-full w-full" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={active.url}
                  alt={active.title ?? "Gallery item"}
                  className="h-full w-full object-contain"
                />
              )}
              {active.title && (
                <p className="bg-navy-deep px-5 py-3 text-sm text-white">
                  {active.title}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
