// "use client";

// import { motion, useInView } from "framer-motion";
// import { useRef } from "react";
// import Reveal from "./Reveal";

// export default function Welcome() {
//   const headingRef = useRef<HTMLDivElement>(null);
//   const isInView = useInView(headingRef, { amount: 0.5, once: false });

//   return (
//     <section className="relative w-full bg-cream-soft py-28 md:py-36 px-6 overflow-hidden">
//       <div
//         ref={headingRef}
//         className="absolute top-8 md:top-14 left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none"
//         aria-hidden="true"
//       >
//         <svg viewBox="0 0 900 180" className="w-[90%] max-w-[820px] h-auto">
//           <motion.text
//             x="50%"
//             y="140"
//             textAnchor="middle"
//             fontFamily="var(--font-display)"
//             fontSize="160"
//             fontStyle="italic"
//             fill="none"
//             stroke="var(--color-terracotta)"
//             strokeWidth="1.2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             initial={{ pathLength: 0, opacity: 0 }}
//             animate={
//               isInView
//                 ? { pathLength: 1, opacity: 0.5 }
//                 : { pathLength: 0, opacity: 0 }
//             }
//             transition={{
//               pathLength: { duration: 2.4, ease: "easeInOut" },
//               opacity: { duration: 0.4 },
//             }}
//           >
//             Welcome
//           </motion.text>
//         </svg>
//       </div>

//       <div className="relative max-w-2xl mx-auto text-center pt-20 md:pt-28">
//         <Reveal>
//           <p className="text-terracotta-dark font-body text-[11px] tracking-[0.35em] uppercase mb-8">
//             Persimmon Farmstead
//           </p>
//         </Reveal>

//         <Reveal delay={0.1}>
//           <h2 className="font-display italic text-ink text-[2rem] md:text-[2.75rem] leading-[1.4] mb-8 tracking-tight">
//             A place to slow down, breathe deep,
//             <br />
//             and feel completely at home.
//           </h2>
//         </Reveal>

//         <Reveal delay={0.25}>
//           <span className="block w-10 h-px bg-terracotta/40 mx-auto mb-8" aria-hidden="true" />
//           <p className="text-ink/50 font-body text-sm md:text-base leading-relaxed max-w-sm mx-auto">
//             Set among open fields and quiet orchards, every detail here is
//             shaped around one promise &mdash; comfort that feels personal,
//             never staged.
//           </p>
//         </Reveal>

//         <Reveal delay={0.45}>
//           <div className="mt-20 flex flex-col items-center gap-3">
//             <motion.div
//               animate={{ y: [0, 8, 0] }}
//               transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
//               className="w-px h-10 bg-gradient-to-b from-terracotta to-transparent"
//               aria-hidden="true"
//             />
//             <p className="text-ink/35 font-body text-[10px] tracking-[0.25em] uppercase">
//               Scroll to explore
//             </p>
//           </div>
//         </Reveal>
//       </div>
//     </section>
//   );
// }


"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";

export default function Welcome() {
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, { amount: 0.5, once: false });

  return (
    <section className="relative w-full bg-cream-soft py-16 md:py-20 px-6 overflow-hidden">
      <div
        ref={headingRef}
        className="absolute top-2 md:top-4 left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 3969 750"
          className="w-[70%] max-w-[460px] h-auto"
          style={{ transform: "scale(1,-1)" }}
        >
          <motion.path
            d="M555.6 488.8 258.4 -5.0H218.8L139.8 624.0Q135.2 661.8 118.2 674.4Q101.2 687.0 86.0 688.0L90.4 708.0Q114.0 707.0 147.9 706.0Q181.8 705.0 217.0 705.0Q254.8 705.0 286.7 706.0Q318.6 707.0 339.4 708.0L335.0 688.0Q302.6 686.0 289.6 670.4Q276.6 654.8 281.4 604.0L334.0 142.4L311.0 120.8L548.2 514.0ZM906.2 558.4Q933.2 610.0 934.1 637.2Q935.0 664.4 914.2 675.3Q893.4 686.2 852.6 688.0L857.6 708.0Q873.0 707.0 895.3 706.5Q917.6 706.0 941.5 705.5Q965.4 705.0 982.8 705.0Q1006.8 705.0 1024.6 706.0Q1042.4 707.0 1058.4 708.0L1053.4 688.0Q1035.4 683.4 1017.6 674.2Q999.8 665.0 981.5 645.0Q963.2 625.0 943.6 588.2L633.4 -5.0H593.8L502.8 624.0Q497.6 661.2 484.7 674.1Q471.8 687.0 459.0 688.0L463.4 708.0Q485.0 707.0 516.4 706.0Q547.8 705.0 580.0 705.0Q625.0 705.0 663.6 706.0Q702.2 707.0 726.4 708.0L722.0 688.0Q671.6 686.0 654.6 671.0Q637.6 656.0 644.4 604.0L706.6 155.6L684.0 136.4Z"
            transform="translate(0, 0)"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: {
                duration: 0.55,
                delay: isInView ? 0.0 : 0,
                ease: "easeInOut",
              },
              opacity: { duration: 0.15, delay: isInView ? 0.0 : 0 },
            }}
          />

          <motion.path
            d="M115.2 220.2Q161.6 237.6 201.3 257.1Q241.0 276.6 267.6 299.2Q305.2 332.2 328.0 376.8Q350.8 421.4 350.8 474.0Q350.8 497.0 346.8 504.0Q342.8 511.0 334.8 511.0Q311.8 511.0 285.0 488.8Q258.2 466.6 232.2 428.5Q206.2 390.4 184.7 342.2Q163.2 294.0 150.2 240.9Q137.2 187.8 137.2 136.4Q137.2 82.6 157.8 61.3Q178.4 40.0 211.8 40.0Q241.4 40.0 281.4 59.2Q321.4 78.4 360.2 128.0L376.2 120.0Q356.0 87.0 323.0 56.0Q290.0 25.0 247.3 5.5Q204.6 -14.0 154.4 -14.0Q111.6 -14.0 77.8 2.0Q44.0 18.0 25.0 49.5Q6.0 81.0 6.0 127.0Q6.0 176.4 23.0 231.7Q40.0 287.0 71.3 339.9Q102.6 392.8 146.2 436.0Q189.8 479.2 243.0 504.6Q296.2 530.0 356.8 530.0Q396.6 530.0 423.7 511.5Q450.8 493.0 450.8 455.2Q450.8 416.0 428.7 381.9Q406.6 347.8 369.5 319.7Q332.4 291.6 287.8 269.6Q243.2 247.6 198.0 231.6Q152.8 215.6 114.2 206.0Z"
            transform="translate(955, 0)"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: {
                duration: 0.55,
                delay: isInView ? 0.45 : 0,
                ease: "easeInOut",
              },
              opacity: { duration: 0.15, delay: isInView ? 0.45 : 0 },
            }}
          />

          <motion.path
            d="M128.8 85.0Q121.2 58.0 125.8 44.5Q130.4 31.0 145.4 31.0Q159.4 31.0 175.9 48.3Q192.4 65.6 210.8 117.4L227.0 162.0H246.0L221.0 89.0Q207.2 49.0 186.3 26.7Q165.4 4.4 141.4 -4.8Q117.4 -14.0 92.2 -14.0Q59.6 -14.0 40.9 -2.1Q22.2 9.8 14.9 31.0Q7.6 52.2 9.9 79.7Q12.2 107.2 21.6 138.8L180.6 667.0Q190.6 701.0 178.6 717.0Q166.6 733.0 117.6 733.0L124.6 754.0Q190.4 755.0 241.0 765.5Q291.6 776.0 338.6 795.0Z"
            transform="translate(1411, 0)"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: {
                duration: 0.55,
                delay: isInView ? 0.9 : 0,
                ease: "easeInOut",
              },
              opacity: { duration: 0.15, delay: isInView ? 0.9 : 0 },
            }}
          />

          <motion.path
            d="M346.6 510.0Q309.0 510.0 272.5 478.8Q236.0 447.6 206.6 394.2Q177.2 340.8 159.7 273.6Q142.2 206.4 142.2 134.4Q142.2 82.2 162.7 59.1Q183.2 36.0 216.2 36.0Q249.4 36.0 284.2 56.0Q319.0 76.0 354.2 128.0L374.2 120.0Q354.4 87.0 323.2 56.0Q292.0 25.0 251.5 5.5Q211.0 -14.0 162.0 -14.0Q95.6 -14.0 53.6 23.4Q11.6 60.8 11.6 137.4Q11.6 185.8 26.3 239.7Q41.0 293.6 68.9 345.3Q96.8 397.0 137.0 438.5Q177.2 480.0 228.2 505.0Q279.2 530.0 339.6 530.0Q390.8 530.0 423.6 504.1Q456.4 478.2 456.4 437.4Q456.4 413.2 444.9 390.1Q433.4 367.0 413.2 352.0Q393.0 337.0 367.0 337.0Q344.0 337.0 329.6 351.1Q315.2 365.2 315.2 388.4Q315.2 425.4 341.4 452.1Q367.6 478.8 401.0 486.6Q392.2 497.4 379.4 503.7Q366.6 510.0 346.6 510.0Z"
            transform="translate(1704, 0)"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: {
                duration: 0.55,
                delay: isInView ? 1.35 : 0,
                ease: "easeInOut",
              },
              opacity: { duration: 0.15, delay: isInView ? 1.35 : 0 },
            }}
          />

          <motion.path
            d="M322.0 510.0Q296.0 510.0 269.1 483.3Q242.2 456.6 217.9 411.3Q193.6 366.0 174.3 310.0Q155.0 254.0 144.0 194.4Q133.0 134.8 133.0 80.6Q133.0 41.2 143.5 23.6Q154.0 6.0 174.8 6.0Q200.4 6.0 227.1 32.1Q253.8 58.2 278.2 102.7Q302.6 147.2 321.6 202.8Q340.6 258.4 351.8 318.3Q363.0 378.2 363.0 434.6Q363.0 477.4 352.6 493.7Q342.2 510.0 322.0 510.0ZM15.0 148.2Q15.0 193.4 27.4 245.4Q39.8 297.4 65.0 347.8Q90.2 398.2 127.5 439.4Q164.8 480.6 215.0 505.3Q265.2 530.0 327.6 530.0Q399.6 530.0 440.3 489.3Q481.0 448.6 481.0 367.8Q481.0 322.6 468.6 270.6Q456.2 218.6 431.0 168.2Q405.8 117.8 368.5 76.6Q331.2 35.4 281.0 10.7Q230.8 -14.0 168.4 -14.0Q96.4 -14.0 55.7 27.0Q15.0 68.0 15.0 148.2Z"
            transform="translate(2157, 0)"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: {
                duration: 0.55,
                delay: isInView ? 1.8 : 0,
                ease: "easeInOut",
              },
              opacity: { duration: 0.15, delay: isInView ? 1.8 : 0 },
            }}
          />

          <motion.path
            d="M144.6 0.0H21.6L142.4 431.0Q146.2 442.8 147.5 455.1Q148.8 467.4 145.6 476.2Q142.4 485.0 129.6 485.0Q110.8 485.0 94.8 465.4Q78.8 445.8 61.6 398.6L44.6 352.0H25.6L51.8 427.0Q66.4 467.4 87.5 489.6Q108.6 511.8 133.3 520.9Q158.0 530.0 182.0 530.0Q214.8 530.0 231.0 517.1Q247.2 504.2 251.9 483.1Q256.6 462.0 253.4 437.6Q250.2 413.2 244.2 390.0ZM400.0 414.0Q405.8 432.2 408.3 447.6Q410.8 463.0 406.9 472.5Q403.0 482.0 388.4 482.0Q364.0 482.0 335.5 452.1Q307.0 422.2 277.1 368.3Q247.2 314.4 218.6 241.5Q190.0 168.6 165.4 82.8L180.0 182.0Q223.6 310.4 263.4 386.8Q303.2 463.2 347.3 496.6Q391.4 530.0 445.8 530.0Q478.2 530.0 494.7 517.1Q511.2 504.2 516.4 482.6Q521.6 461.0 518.3 434.2Q515.0 407.4 507.4 379.0L402.2 0.0H277.0ZM661.2 414.0Q670.4 441.8 670.2 461.9Q670.0 482.0 653.6 482.0Q630.4 482.0 603.2 454.8Q576.0 427.6 545.6 374.3Q515.2 321.0 483.9 243.9Q452.6 166.8 421.4 66.4L430.8 145.2Q467.4 256.0 500.2 330.1Q533.0 404.2 566.0 448.2Q599.0 492.2 634.4 511.1Q669.8 530.0 710.2 530.0Q753.0 530.0 770.8 508.2Q788.6 486.4 787.9 452.3Q787.2 418.2 774.2 379.0L676.4 85.0Q666.4 55.2 671.2 43.1Q676.0 31.0 690.8 31.0Q705.8 31.0 722.5 47.8Q739.2 64.6 758.2 117.4L774.4 162.0H793.4L768.4 89.0Q754.4 47.0 732.7 25.0Q711.0 3.0 686.5 -5.5Q662.0 -14.0 638.6 -14.0Q610.4 -14.0 592.3 -5.3Q574.2 3.4 564.2 19.0Q551.8 38.8 554.2 68.9Q556.6 99.0 569.8 138.8Z"
            transform="translate(2673, 0)"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: {
                duration: 0.55,
                delay: isInView ? 2.25 : 0,
                ease: "easeInOut",
              },
              opacity: { duration: 0.15, delay: isInView ? 2.25 : 0 },
            }}
          />

          <motion.path
            d="M115.2 220.2Q161.6 237.6 201.3 257.1Q241.0 276.6 267.6 299.2Q305.2 332.2 328.0 376.8Q350.8 421.4 350.8 474.0Q350.8 497.0 346.8 504.0Q342.8 511.0 334.8 511.0Q311.8 511.0 285.0 488.8Q258.2 466.6 232.2 428.5Q206.2 390.4 184.7 342.2Q163.2 294.0 150.2 240.9Q137.2 187.8 137.2 136.4Q137.2 82.6 157.8 61.3Q178.4 40.0 211.8 40.0Q241.4 40.0 281.4 59.2Q321.4 78.4 360.2 128.0L376.2 120.0Q356.0 87.0 323.0 56.0Q290.0 25.0 247.3 5.5Q204.6 -14.0 154.4 -14.0Q111.6 -14.0 77.8 2.0Q44.0 18.0 25.0 49.5Q6.0 81.0 6.0 127.0Q6.0 176.4 23.0 231.7Q40.0 287.0 71.3 339.9Q102.6 392.8 146.2 436.0Q189.8 479.2 243.0 504.6Q296.2 530.0 356.8 530.0Q396.6 530.0 423.7 511.5Q450.8 493.0 450.8 455.2Q450.8 416.0 428.7 381.9Q406.6 347.8 369.5 319.7Q332.4 291.6 287.8 269.6Q243.2 247.6 198.0 231.6Q152.8 215.6 114.2 206.0Z"
            transform="translate(3513, 0)"
            fill="none"
            stroke="var(--color-terracotta)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={
              isInView
                ? { pathLength: 1, opacity: 0.55 }
                : { pathLength: 0, opacity: 0 }
            }
            transition={{
              pathLength: {
                duration: 0.55,
                delay: isInView ? 2.7 : 0,
                ease: "easeInOut",
              },
              opacity: { duration: 0.15, delay: isInView ? 2.7 : 0 },
            }}
          />
        </svg>
      </div>

      <div className="relative max-w-xl mx-auto text-center pt-10 md:pt-14">
        <Reveal>
          <p className="text-terracotta-dark font-body text-[11px] tracking-[0.35em] uppercase mb-4">
            Persimmon Farmstead
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="font-display italic text-ink text-[1.65rem] md:text-[2.1rem] leading-[1.35] mb-5 tracking-tight">
            A place to slow down, breathe deep,
            <br />
            and feel completely at home.
          </h2>
        </Reveal>

        <Reveal delay={0.25}>
          <span className="block w-10 h-px bg-terracotta/40 mx-auto mb-5" aria-hidden="true" />
          <p className="text-ink/50 font-body text-sm leading-relaxed max-w-lg mx-auto">
            Set among open fields and quiet orchards, every detail here is shaped around one promise — comfort that feels personal, never staged. From the slow mornings on the porch to the long evenings under open sky, Persimmon Farmstead was built for people who want to feel at home, not just hosted.
          </p>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="mt-10 flex flex-col items-center gap-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-px h-7 bg-gradient-to-b from-terracotta to-transparent"
              aria-hidden="true"
            />
            <p className="text-ink/35 font-body text-[10px] tracking-[0.25em] uppercase">
              Scroll to explore
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}