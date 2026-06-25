"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Stay", href: "/stay" },
  { label: "Amenities", href: "/amenities" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 ${
        scrolled ? "px-4 md:px-8 pt-4" : "px-0 pt-0"
      }`}
    >
      <nav
        className={`flex items-center justify-between transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? "w-full max-w-6xl rounded-full border border-ink/10 bg-cream-soft/70 shadow-[0_8px_30px_rgba(43,27,17,0.08)] px-5 md:px-6 py-3"
            : "w-full rounded-none border-b border-cream/10 bg-transparent px-6 md:px-10 py-5"
        }`}
      >

      <Link href="/" className="flex items-center gap-2">
        <img src="/logo.png" alt="Persimmon Farmstead" className="h-8 md:h-10 w-auto" />
      </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-sm font-body transition-colors ${
                scrolled
                  ? "text-ink/80 hover:text-terracotta-dark"
                  : "text-cream/90 hover:text-cream"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:block">
          <Link
            href="/contact#form"
            className={`inline-flex items-center gap-2 rounded-full text-sm font-body px-5 py-2.5 transition-colors ${
              scrolled
                ? "bg-terracotta text-cream hover:bg-terracotta-dark"
                : "bg-cream/15 text-cream border border-cream/40 hover:bg-cream/25"
            }`}
          >
            Book Now
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          className={`md:hidden w-9 h-9 flex items-center justify-center transition-colors ${
            scrolled ? "text-ink" : "text-cream"
          }`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 md:hidden bg-ink/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 z-50 h-full w-[78%] max-w-[340px] md:hidden bg-cream-soft flex flex-col"
            >
              <div
                className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(circle_at_80%_10%,_var(--color-terracotta)_1px,_transparent_1px)] bg-[size:22px_22px]"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between px-6 py-6 border-b border-ink/10">
                <span className="font-display italic text-terracotta-dark text-lg">
                  Menu
                </span>
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="w-9 h-9 flex items-center justify-center text-ink rounded-full hover:bg-ink/5 transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <nav className="relative flex-1 flex flex-col px-6 pt-8 gap-1">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + 0.06 * i, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-3 py-3.5 border-b border-ink/[0.06]"
                    >
                      <span className="text-terracotta-dark/50 font-body text-[11px] tracking-wide">
                        0{i + 1}
                      </span>
                      <span className="font-display text-ink text-2xl tracking-tight group-hover:text-terracotta-dark transition-colors">
                        {item.label}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + 0.06 * navItems.length, duration: 0.35 }}
                className="relative px-6 pb-8"
              >
                <Link
                  href="/contact#form"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full rounded-full bg-terracotta text-cream font-body text-sm tracking-wide uppercase px-6 py-3.5 hover:bg-terracotta-dark transition-colors"
                >
                  Book Now
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}