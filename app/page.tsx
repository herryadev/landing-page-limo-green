"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ColorVariantsSection } from "@/components/ColorVariantsSection";
import { HeroSection } from "@/components/HeroSection";
import { VideoSection } from "@/components/VideoSection";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [heroPointerEvents, setHeroPointerEvents] = useState(true);
  const [loadVideo, setLoadVideo] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const videoOpacity = useTransform(scrollYProgress, [0.28, 0.52], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setHeroPointerEvents(v < 0.38);
    if (v > 0.12) setLoadVideo(true);
  });

  useLayoutEffect(() => {
    const v = scrollYProgress.get();
    setHeroPointerEvents(v < 0.38);
    if (v > 0.12) setLoadVideo(true);
  }, [scrollYProgress]);

  const scrollToExploded = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const h = el.offsetHeight;
    window.scrollTo({
      top: top + h * 0.48,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    if (!loadVideo) return;
    const v = videoRef.current;
    if (!v) return;
    const p = v.play();
    if (p !== undefined) void p.catch(() => undefined);
  }, [loadVideo]);

  return (
    <main>
      <div ref={containerRef} className="relative h-[220vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <motion.div
            style={{ opacity: videoOpacity }}
            className="absolute inset-0 z-0"
          >
            <VideoSection videoRef={videoRef} loadVideo={loadVideo} />
          </motion.div>

          <motion.div
            style={{ opacity: heroOpacity }}
            className={
              heroPointerEvents
                ? "absolute inset-0 z-10"
                : "pointer-events-none absolute inset-0 z-10"
            }
          >
            <HeroSection
              scrollYProgress={scrollYProgress}
              onWatchAnimation={scrollToExploded}
            />
          </motion.div>
        </div>
      </div>

      <ColorVariantsSection />
    </main>
  );
}
