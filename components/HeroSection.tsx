"use client";

import Image from "next/image";
import { motion, useTransform, type MotionValue } from "framer-motion";

type HeroSectionProps = {
  scrollYProgress: MotionValue<number>;
  onWatchAnimation: () => void;
};

export function HeroSection({
  scrollYProgress,
  onWatchAnimation,
}: HeroSectionProps) {
  const imageY = useTransform(scrollYProgress, [0, 0.45], [0, -72]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.08]);

  return (
    <div className="relative flex h-full w-full flex-col bg-gradient-to-b from-white via-neutral-50 to-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(255,255,255,0.9),transparent)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-neutral-100/30" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,255,0.20),transparent_80%)]" />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center px-6 pb-16 pt-24 md:px-10 md:pt-28">
        <div className="flex max-w-6xl flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl text-4xl font-semibold tracking-tight text-neutral-950 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            VinFast Limo Green
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 max-w-xl text-base font-medium tracking-wide text-neutral-500 sm:text-lg md:text-xl"
          >
            Future of Electric Mobility
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
          >
            <a
              href="https://vinfastauto.com"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto inline-flex min-h-11 min-w-[180px] items-center justify-center rounded-full bg-neutral-950 px-8 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-neutral-800"
            >
              Đặt cọc ngay
            </a>
          </motion.div>
        </div>

        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="relative mt-10 flex w-full max-w-5xl flex-1 items-end justify-center md:mt-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/9] w-full max-w-4xl md:aspect-[2/1]"
          >
            <Image
              src="/Do-min.png"
              alt="VinFast Limo Green"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 896px"
              className="object-contain object-bottom drop-shadow-2xl"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
