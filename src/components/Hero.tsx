"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1920&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1920&q=80",
  "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1920&q=80",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section id="home" className="relative w-full h-[78vh] md:min-h-screen overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slides[index]}
            alt="Persimmon Farmstead"
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-r from-terracotta/85 via-terracotta/55 to-terracotta/15" />

      <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[radial-gradient(circle_at_20%_30%,_white_1px,_transparent_1px)] bg-[size:24px_24px]" />

      <div className="relative z-10 h-full flex items-center px-6 md:px-16 lg:px-24 pt-20 md:pt-24 pb-10 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-md w-full"
        >
          <div
            className="hidden md:block absolute -left-16 -top-24 w-[440px] h-[440px] rounded-full border border-cream/25 animate-[spin_60s_linear_infinite]"
            aria-hidden="true"
          />

          <p className="text-cream/85 font-body text-sm md:text-base tracking-wide leading-relaxed mb-5 md:mb-6">
            Our farmstead remains rustic, refined,
            <br />a true countryside escape
          </p>

          <h1 className="font-display text-cream text-[2.5rem] md:text-6xl lg:text-[5.5rem] leading-[1.02] md:leading-[1.05] mb-6 md:mb-10 drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
            Bring
            <br />
            elegancy at
            <br />
            your level
          </h1>

          <div className="flex items-center gap-4">
            <button
              aria-label="Previous slide"
              onClick={prev}
              className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-cream/40 flex items-center justify-center text-cream hover:bg-cream/10 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              aria-label="Next slide"
              onClick={next}
              className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-cream/40 flex items-center justify-center text-cream hover:bg-cream/10 transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>

            <div className="flex items-center gap-1.5 ml-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-cream" : "w-1.5 bg-cream/40"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}