"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yMain = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  const yAccent = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative w-full bg-cream-soft py-32 md:py-44 overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-[1.05fr_1fr] gap-20 md:gap-24 items-center">
        <div className="order-2 md:order-1 relative h-[460px] md:h-[600px]">
          <div
            className="absolute left-[6%] top-0 w-[78%] h-[88%] rounded-sm border border-terracotta/20"
            aria-hidden="true"
          />

          <motion.div
            style={{ y: yMain }}
            className="absolute left-0 top-8 w-[70%] aspect-[4/5] rounded-sm overflow-hidden shadow-[0_40px_80px_-25px_rgba(43,27,17,0.3)]"
          >
            <img
              src="https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1000&q=80"
              alt="Warm farmstead interior"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-cream/20" />
          </motion.div>

          <motion.div
            style={{ y: yAccent }}
            className="absolute right-0 bottom-0 w-[50%] aspect-[3/4] rounded-sm overflow-hidden border-[10px] border-cream-soft shadow-[0_40px_80px_-25px_rgba(43,27,17,0.35)]"
          >
            <img
              src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80"
              alt="Farmstead window detail"
              className="w-full h-full object-cover"
            />
          </motion.div>

          <div
            className="hidden md:block absolute -left-10 bottom-6 w-24 h-24 rounded-full border border-terracotta/30"
            aria-hidden="true"
          />
          <p
            className="hidden md:block absolute -left-2 bottom-16 -rotate-90 origin-left text-terracotta-dark/50 font-display text-xs tracking-[0.3em] uppercase"
            aria-hidden="true"
          >
            Est. 2014
          </p>
        </div>

        <div className="order-1 md:order-2">
          <Reveal>
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-10 bg-terracotta" aria-hidden="true" />
              <p className="text-terracotta-dark font-body text-xs tracking-[0.3em] uppercase">
                Our Story
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-ink leading-[0.95] mb-10">
              <span className="block text-7xl md:text-8xl text-terracotta-dark mb-1">
                A
              </span>
              <span className="block text-3xl md:text-[2.6rem] leading-[1.15]">
                farmstead built on
                <br />
                quiet hospitality
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-ink/70 font-body text-base md:text-lg leading-relaxed mb-5 max-w-md">
              Persimmon Farmstead began as a single cottage at the edge of an
              orchard, built for travelers who wanted distance from the city
              without losing comfort.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-ink/70 font-body text-base md:text-lg leading-relaxed mb-16 max-w-md">
              Today it carries that same character &mdash; handcrafted
              interiors, home-style meals, and views that change with the
              season. Every guest leaves with a little more quiet than they
              arrived with.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex items-stretch border-t border-ink/15">
              <div className="flex-1 pt-7 pr-7">
                <p className="font-display text-4xl md:text-[3rem] text-ink leading-none">
                  12+
                </p>
                <p className="text-ink/50 font-body text-[11px] tracking-[0.15em] uppercase mt-3">
                  Years open
                </p>
              </div>
              <div className="w-px bg-ink/15" aria-hidden="true" />
              <div className="flex-1 pt-7 px-7">
                <p className="font-display text-4xl md:text-[3rem] text-ink leading-none">
                  3,200+
                </p>
                <p className="text-ink/50 font-body text-[11px] tracking-[0.15em] uppercase mt-3">
                  Guests hosted
                </p>
              </div>
              <div className="w-px bg-ink/15" aria-hidden="true" />
              <div className="flex-1 pt-7 pl-7">
                <p className="font-display text-4xl md:text-[3rem] text-ink leading-none">
                  14
                </p>
                <p className="text-ink/50 font-body text-[11px] tracking-[0.15em] uppercase mt-3">
                  Rooms
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}